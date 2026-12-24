import Utils from '../Utils';
import Tokens from './Tokens';
import Context from './Context';
import Tokenizer from './Tokenizer';
import Optimizer from './Optimizer';
import Constants from '../Constants';


const TPL_AST_REGEXP = /^\s*\[\s*[0-9]+.*\]\s*$/;


let ctx = new Context('');
let tokenizer: Tokenizer | null = null;

const
	T_NOP = -1, T_BREAK = -2, T_ARRAY = -3,
	isDevVersion = (Constants.VERSION === 'dev'),
	// used to convert control characters into regular characters
	stringEscapeRegExp = /\\(x[0-9A-F]{2}|u[0-9A-F]{4}|\n|.)/g,
	// error messages
	E_ILLEGAL_BREAK = 'illegal break statement',
	E_ILLEGAL_CONTINUE = 'illegal continue statement',
	E_KEY_VALUE_MUST_DIFFER = 'key and value must differ',
	E_MIXED_ARRAY_MAP = 'cant\'t mix array and map',
	E_UNEXPECTED = (value: string) => `unexpected ${value}`,
	E_DUPLICATE_PARAMETER = (value: string) => `duplicate parameter name "${value}"`,
	E_UNTERMINATED_REGEXP = (value: string) => `unterminated regexp literal "${value}"`,
	E_UNTERMINATED_STRING = (value: string) => `unterminated string literal ${value}`,
	E_DUPLICATE_LABEL = (value: string) => `label "${value}" has already been declared`,
	E_UNDEFINED_LABEL = (value: string) => `undefined label "${value}"`,
	E_EXCEPTION = (uri: string, line: number, message: string) => `${uri}(${line}) Syntax error: ${message}`;


class ParserException extends Error {

	baseURI: string;
	lineNumber: number;

	constructor(lex: Tokenizer, message: string) {
		const baseURI = ctx.baseURI, lineNumber = lex.getCurrentLineNumber();
		super(E_EXCEPTION(baseURI, lineNumber, message));
		this.name = 'HistoneSyntaxError';
		this.baseURI = baseURI;
		this.lineNumber = lineNumber;
	}

	toString() {
		return this.message;
	}
}

const parserException = (lex: Tokenizer, message?: string): any => {
	if (!message) {
		const token = lex.testToken();
		message = E_UNEXPECTED(token.type === Tokenizer.T_EOF ? 'EOF' : '"' + token.value + '"');
	}
	throw new ParserException(lex, message);
}

const escapeStringLiteral = (value: string) => (
	value.replace(stringEscapeRegExp, (_, match) => {
		switch (match[0]) {
			// null character
			case '0': return String.fromCharCode(0);
			// backspace
			case 'b': return String.fromCharCode(8);
			// form feed
			case 'f': return String.fromCharCode(12);
			// new line
			case 'n': return String.fromCharCode(10);
			// carriage return
			case 'r': return String.fromCharCode(13);
			// horizontal tab
			case 't': return String.fromCharCode(9);
			// vertical tab
			case 'v': return String.fromCharCode(11);
			// hexadecimal sequence (2 digits: dd)
			case 'x': return String.fromCharCode(parseInt(match.substr(1), 16));
			// unicode sequence (4 hex digits: dddd)
			case 'u': return String.fromCharCode(parseInt(match.substr(1), 16));
			// by default return escaped character "as is"
			default: return match;
		}
	})
);

const parseExpressionList = (lex: Tokenizer) => {
	const result: any[] = [];
	do result.push(startExpression(lex));
	while (lex.nextToken(Tokens.COMMA));
	return result;
}

const parseArgumentList = (lex: Tokenizer) => {
	let result: any[] = [];
	if (lex.nextToken(Tokens.LPAREN) && !lex.nextToken(Tokens.RPAREN)) {
		result = parseExpressionList(lex);
		if (!lex.nextToken(Tokens.RPAREN)) parserException(lex);
	}
	return result;
}

const parseMacroParameters = (lex: Tokenizer, allowSingle?: boolean) => {

	let paramName;
	const result: any[] = [];

	if (allowSingle && (paramName = lex.nextToken(Tokens.ID))) {
		result.push(paramName.value, null);
	}

	else if (lex.nextToken(Tokens.LPAREN) && !lex.nextToken(Tokens.RPAREN)) {

		do {

			if (paramName = lex.nextToken(Tokens.ID)) {
				if (result.indexOf(paramName = paramName.value) !== -1) parserException(lex, E_DUPLICATE_PARAMETER(paramName));
				result.push(paramName, lex.nextToken(Tokens.EQ) ? [result.length / 2, startExpression(lex)] : null);
			} else parserException(lex);

		} while (lex.nextToken(Tokens.COMMA));



		if (!lex.nextToken(Tokens.RPAREN)) parserException(lex);

	}


	return result;

}

const parseStartStatement = (lex: Tokenizer, result: any[]) => {

	let node = lex.nextToken();

	switch (node.type) {
		case Tokens.CMT_START: node = commentStatement(lex); break;
		case Tokens.AST_START: node = astStatement(lex); break;
		case Tokens.BLOCK_START: node = templateStatement(lex); break;
		case Tokens.LITERAL_START: node = literalStatement(lex); break;
		case Tokenizer.T_EOF: node = [T_BREAK]; break;
		default: node = node.value;
	}

	switch (Utils.isArray(node) ? node[0] : null) {
		case T_NOP: return true;
		case T_BREAK: return false;
		case T_ARRAY: Array.prototype.push.apply(result, node.slice(1)); return true;
		default: result.push(node); return true;
	}

}

const extractReferences = (node: any[]) => {

	const keys: string[] = [], values: any[] = [];

	const doExtract = (node: any[]) => {

		if (Utils.isArray(node)) switch (node[0]) {

			case Constants.AST_REF: {
				if (node.length > 3) {
					const key = node.slice(2).join('.');
					if (keys.indexOf(key) === -1) {
						keys.push(key);
						values.push([
							node[0],
							node[3],
							node[2]
						]);
					}
					node.splice(3);
				}
				break;
			}

			case Constants.AST_MACRO: {
				break;
			}

			default: for (let c = 1; c < node.length; c++) {
				doExtract(node[c]);
			}

		}

	};

	doExtract(node);

	return values.length ? values : Constants.RTTI_V_CLEAN;

}

const getTokenizer = (): Tokenizer => (tokenizer || (tokenizer = new Tokenizer(
	[Tokens.PROP, Tokens.UNDEFINED], /undefined\b/,
	[Tokens.PROP, Tokens.NULL], /null\b/,
	[Tokens.PROP, Tokens.TRUE], /true\b/,
	[Tokens.PROP, Tokens.FALSE], /false\b/,
	[Tokens.PROP, Tokens.STATEMENT, Tokens.ELSEIF], /elseif\b/,
	[Tokens.PROP, Tokens.STATEMENT, Tokens.IF], /if\b/,
	[Tokens.PROP, Tokens.STATEMENT, Tokens.IN], /in\b/,
	[Tokens.PROP, Tokens.STATEMENT, Tokens.AS], /as\b/,
	[Tokens.PROP, Tokens.STATEMENT, Tokens.FOR], /for\b/,
	[Tokens.PROP, Tokens.STATEMENT, Tokens.VAR], /var\b/,
	[Tokens.PROP, Tokens.STATEMENT, Tokens.ELSE], /else\b/,
	[Tokens.PROP, Tokens.STATEMENT, Tokens.MACRO], /macro\b/,
	[Tokens.PROP, Tokens.STATEMENT, Tokens.RETURN], /return\b/,
	[Tokens.PROP, Tokens.STATEMENT, Tokens.BREAK], /break\b/,
	[Tokens.PROP, Tokens.STATEMENT, Tokens.CONTINUE], /continue\b/,
	[Tokens.PROP, Tokens.STATEMENT, Tokens.WHILE], /while\b/,
	Tokens.BIN, /0[bB][0-1]+/,
	Tokens.HEX, /0[xX][0-9A-Fa-f]+/,
	Tokens.FLOAT, /(?:[0-9]*\.)?[0-9]+[eE][+-]?[0-9]+/,
	Tokens.FLOAT, /[0-9]*\.[0-9]+/,
	Tokens.INT, /[0-9]+/,
	[Tokens.PROP, Tokens.REF, Tokens.THIS], /this\b/,
	[Tokens.PROP, Tokens.REF], /self\b/,
	[Tokens.PROP, Tokens.REF, Tokens.GLOBAL], /global\b/,
	[Tokens.PROP, Tokens.REF, Tokens.ID], /[_$a-zA-Z][_$a-zA-Z0-9]*/,
	Tokens.SPACES, /[\x0A\x0D\x09\x20]+/,
	Tokens.LITERAL_START, '{{%',
	Tokens.LITERAL_END, '%' + '}}',
	Tokens.AST_START, '{{#',
	Tokens.AST_END, '#}}',
	Tokens.CMT_START, '{{*',
	Tokens.CMT_END, '*}}',
	Tokens.BLOCK_END, isDevVersion ? /\}\}(?:\*\/)?/ : '}}',
	Tokens.BLOCK_START, isDevVersion ? /(?:\/\*)?\{\{/ : '{{',
	Tokens.METHOD, '->',
	Tokens.ARROW, '=>',
	Tokens.NEQ, '!=',
	Tokens.OR, '||',
	Tokens.AND, '&&',
	Tokens.BNOT, '~',
	Tokens.BLS, '<<',
	Tokens.BRS, '>>',
	Tokens.BXOR, '^',
	Tokens.BOR, '|',
	Tokens.BAND, '&',
	Tokens.NOT, '!',
	Tokens.SUPPRESS, '@',
	Tokens.DQUOTE, '"',
	Tokens.SQUOTE, "'",
	Tokens.EQ, '=',
	Tokens.MOD, '%',
	Tokens.COLON, ':',
	Tokens.COMMA, ',',
	Tokens.QUERY, '?',
	Tokens.LE, '<=',
	Tokens.GE, '>=',
	Tokens.LT, '<',
	Tokens.GT, '>',
	Tokens.DOT, '.',
	Tokens.MINUS, '-',
	Tokens.PLUS, '+',
	Tokens.STAR, '*',
	Tokens.SLASH, '/',
	Tokens.LPAREN, '(',
	Tokens.RPAREN, ')',
	Tokens.LBRACKET, '[',
	Tokens.RBRACKET, ']'
)));

const arrayExpression = (lex: Tokenizer) => {

	let key, value;
	const result: any[] = [];
	const values: { [key: string]: number } = {};

	do {

		while (lex.nextToken(Tokens.COMMA));
		if (lex.testToken(Tokens.RBRACKET)) break;

		if (key = lex.nextToken([Tokens.PROP, Tokens.INT], Tokens.COLON)) {
			key = key[0].value;
			value = startExpression(lex);
		}

		else if (Utils.isString(key = startExpression(lex)) && lex.nextToken(Tokens.COLON)) {
			value = startExpression(lex);
		}

		else {
			value = key;
			key = 0;
		}



		if (key === 0) {
			if (result[0] === Constants.AST_OBJECT) parserException(lex, E_MIXED_ARRAY_MAP);
			result[0] = Constants.AST_ARRAY;
			result.push(value);
		} else {
			if (result[0] === Constants.AST_ARRAY) parserException(lex, E_MIXED_ARRAY_MAP);
			result[0] = Constants.AST_OBJECT;

			if (values.hasOwnProperty(key)) {
				result.splice(values[key], 2);
				delete values[key];
			}

			values[key] = result.length;
			result.push(value, key);


		}
	} while (lex.nextToken(Tokens.COMMA));

	if (!lex.nextToken(Tokens.RBRACKET)) parserException(lex);
	if (!result.length) result.push(Constants.AST_ARRAY);

	return result;
}

const regexpLiteral = (lex: Tokenizer) => {
	let fragment: any, result: any = '', group = false;
	for (; ;) {
		fragment = lex.nextChar();
		if (!group && fragment === '/') try {
			fragment = lex.setIgnored().nextToken(Tokens.PROP);
			RegExp(result, fragment = fragment ? fragment.value : '');
			result = [Constants.AST_REGEXP, result];
			if (fragment) result.push(fragment.split('').sort().join(''));
			return result;
		} catch (exception: any) {
			parserException(lex, exception.message);
		}
		if (fragment === '\\') result += '\\', fragment = lex.nextChar();
		else if (fragment === '[') group = true;
		else if (fragment === ']') group = false;
		if ([Tokenizer.T_EOF, '\x0A', '\x0D'].indexOf(fragment) !== -1)
			parserException(lex, E_UNTERMINATED_REGEXP(result));
		result += fragment;
	}
}

const stringLiteral = (lex: Tokenizer) => {
	let fragment: any, result = '';
	const start = lex.nextToken().value;
	for (lex = lex.setIgnored(); fragment = lex.nextToken();) {
		if (fragment.type === Tokenizer.T_EOF)
			parserException(lex, E_UNTERMINATED_STRING(start + result + start));
		else if ((fragment = fragment.value) === start)
			return escapeStringLiteral(result);
		else if (fragment === '\\')
			result += '\\' + lex.nextToken().value;
		else result += fragment;
	}
}

const parenthesizedExpression = (lex: Tokenizer) => {
	const expressionOffset = lex.getOffset(), expression = startExpression(lex);
	return (
		// if there is comma after expression, then rollback and parse it as ARROW
		lex.testToken(Tokens.COMMA) ? macroExpression(lex.setOffset(expressionOffset - 1)) :
			!lex.nextToken(Tokens.RPAREN) ? parserException(lex) :
				// if there is arrow after expression, then rollback and parse it as ARROW
				lex.testToken(Tokens.ARROW) ? macroExpression(lex.setOffset(expressionOffset - 1)) :
					expression
	);
}

const referenceExpression = (lex: Tokenizer) => {
	const refName = lex.nextToken().value;
	return ctx.getVar(refName) || [Constants.AST_CALL, refName, ...parseArgumentList(lex), [Constants.AST_GLOBAL]];
}

const primaryExpression = (lex: Tokenizer) => {
	return (
		lex.nextToken(Tokens.NULL) ? null :
			lex.nextToken(Tokens.TRUE) ? true :
				lex.nextToken(Tokens.FALSE) ? false :
					lex.nextToken(Tokens.SLASH) ? regexpLiteral(lex) :
						lex.nextToken(Tokens.AST_START) ? astStatement(lex) :
							lex.nextToken(Tokens.UNDEFINED) ? [Constants.AST_UNDEFINED] :
								lex.nextToken(Tokens.LITERAL_START) ? literalStatement(lex) :
									lex.nextToken(Tokens.LBRACKET) ? arrayExpression(lex) :
										lex.nextToken(Tokens.BLOCK_START) ? nodesStatement(lex, true) :
											lex.nextToken(Tokens.THIS) ? [Constants.AST_THIS] :
												lex.nextToken(Tokens.GLOBAL) ? [Constants.AST_GLOBAL] :
													lex.testToken([Tokens.SQUOTE, Tokens.DQUOTE]) ? stringLiteral(lex) :
														lex.testToken(Tokens.INT) ? parseInt(lex.nextToken().value, 10) :
															lex.testToken(Tokens.BIN) ? parseInt(lex.nextToken().value.slice(2), 2) :
																lex.testToken(Tokens.HEX) ? parseInt(lex.nextToken().value.slice(2), 16) :
																	lex.testToken(Tokens.FLOAT) ? parseFloat(lex.nextToken().value) :
																		lex.testToken(Tokens.REF) ? referenceExpression(lex) :
																			lex.nextToken(Tokens.LPAREN) ? parenthesizedExpression(lex) :
																				parserException(lex)
	);
}

const memberExpression = (lex: Tokenizer) => {
	let result = primaryExpression(lex);

	for (; ;) if (lex.nextToken(Tokens.DOT)) {
		result = [Constants.AST_CALL, Constants.RTTI_M_GET, (lex.nextToken(Tokens.PROP) || parserException(lex)).value, result];
	}

	else if (lex.nextToken(Tokens.LBRACKET)) {
		result = [Constants.AST_CALL, Constants.RTTI_M_GET].concat(parseExpressionList(lex), [result]);
		if (!lex.nextToken(Tokens.RBRACKET)) parserException(lex);
	}

	else if (lex.nextToken(Tokens.METHOD)) {
		result = [Constants.AST_CALL, (lex.nextToken(Tokens.PROP) || parserException(lex)).value].concat(parseArgumentList(lex), [result]);
	}

	else if (lex.testToken(Tokens.LPAREN)) {
		result = [Constants.AST_CALL, Constants.RTTI_M_CALL].concat(parseArgumentList(lex), [result]);
	}

	else return result;
}

const unaryExpression = (lex: Tokenizer): any => {

	// OPTIMIZATION: do not produce AST node in case of -NUMBER

	if (lex.nextToken(Tokens.MINUS)) {
		const expr = unaryExpression(lex);
		if (Utils.isNumber(expr)) return -expr;
		return [Constants.AST_USUB, expr];
	}

	if (lex.nextToken(Tokens.NOT)) {
		return [Constants.AST_NOT, unaryExpression(lex)];
	}

	if (lex.nextToken(Tokens.BNOT)) {
		return [Constants.AST_BNOT, unaryExpression(lex)];
	}

	return memberExpression(lex);
}

const multiplicativeExpression = (lex: Tokenizer) => {
	let result = unaryExpression(lex);
	for (;
		lex.nextToken(Tokens.STAR) && (result = [Constants.AST_MUL, result]) ||
		lex.nextToken(Tokens.SLASH) && (result = [Constants.AST_DIV, result]) ||
		lex.nextToken(Tokens.MOD) && (result = [Constants.AST_MOD, result]);
		result.push(unaryExpression(lex)));
	return result;
}

const additiveExpression = (lex: Tokenizer) => {
	let result = multiplicativeExpression(lex);
	for (;
		lex.nextToken(Tokens.PLUS) && (result = [Constants.AST_ADD, result]) ||
		lex.nextToken(Tokens.MINUS) && (result = [Constants.AST_SUB, result]);
		result.push(multiplicativeExpression(lex)));
	return result;
}

const bitwiseShiftExpression = (lex: Tokenizer) => {
	let result = additiveExpression(lex);
	for (;
		lex.nextToken(Tokens.BLS) && (result = [Constants.AST_BLS, result]) ||
		lex.nextToken(Tokens.BRS) && (result = [Constants.AST_BRS, result]);
		result.push(additiveExpression(lex)));
	return result;
}

const relationalExpression = (lex: Tokenizer) => {
	let result = bitwiseShiftExpression(lex);
	for (;
		lex.nextToken(Tokens.LE) && (result = [Constants.AST_LE, result]) ||
		lex.nextToken(Tokens.GE) && (result = [Constants.AST_GE, result]) ||
		lex.nextToken(Tokens.LT) && (result = [Constants.AST_LT, result]) ||
		lex.nextToken(Tokens.GT) && (result = [Constants.AST_GT, result]);
		result.push(bitwiseShiftExpression(lex)));
	return result;
}

const equalityExpression = (lex: Tokenizer) => {
	let result = relationalExpression(lex);
	for (;
		lex.nextToken(Tokens.EQ) && (result = [Constants.AST_EQ, result]) ||
		lex.nextToken(Tokens.NEQ) && (result = [Constants.AST_NEQ, result]);
		result.push(relationalExpression(lex)));
	return result;
}

const bitwiseANDExpression = (lex: Tokenizer) => {
	let result = equalityExpression(lex);
	for (;
		lex.nextToken(Tokens.BAND) && (result = [Constants.AST_BAND, result]);
		result.push(equalityExpression(lex)));
	return result;
}

const bitwiseXORExpression = (lex: Tokenizer) => {
	let result = bitwiseANDExpression(lex);
	for (;
		lex.nextToken(Tokens.BXOR) && (result = [Constants.AST_BXOR, result]);
		result.push(bitwiseANDExpression(lex)));
	return result;
}

const bitwiseORExpression = (lex: Tokenizer) => {
	let result = bitwiseXORExpression(lex);
	for (;
		lex.nextToken(Tokens.BOR) && (result = [Constants.AST_BOR, result]);
		result.push(bitwiseXORExpression(lex)));
	return result;
}

const logicalANDExpression = (lex: Tokenizer) => {
	let result = bitwiseORExpression(lex);
	for (;
		lex.nextToken(Tokens.AND) && (result = [Constants.AST_AND, result]);
		result.push(bitwiseORExpression(lex)));
	return result;
}

const logicalORExpression = (lex: Tokenizer) => {
	let result = logicalANDExpression(lex);
	for (;
		lex.nextToken(Tokens.OR) && (result = [Constants.AST_OR, result]);
		result.push(logicalANDExpression(lex)));
	return result;
}

const ternaryExpression = (lex: Tokenizer) => {
	let result = logicalORExpression(lex);
	for (;
		lex.nextToken(Tokens.QUERY) && (result = [Constants.AST_TERNARY, result, startExpression(lex)]);
		lex.nextToken(Tokens.COLON) && result.push(startExpression(lex)));

	// OPTIMIZATION: rewrite (!cond ? expr1 : expr2) INTO (cond ? expr2 : expr1)
	if (
		Utils.isArray(result) && result[0] === Constants.AST_TERNARY &&
		Utils.isArray(result[1]) && result[1][0] === Constants.AST_NOT
	) {
		result[1] = result[1][1];
		if (result.length === 3) result.push([Constants.AST_UNDEFINED]);
		result[3] = [result[2], result[2] = result[3]][0];
	}

	return result;
}

const macroExpression = (lex: Tokenizer) => {

	let paramName;
	const body: any = [Constants.AST_NODELIST];
	const result: any[] = [Constants.AST_MACRO, null, body];
	const params = parseMacroParameters(lex, true);

	if (!lex.nextToken(Tokens.ARROW)) parserException(lex);

	ctx.scopeEnter();
	ctx.macroEnter(result);
	ctx.setVar('self');

	if (params.length) {
		result.push(params.length / 2);
		while (params.length) {
			ctx.setVar(params.shift());
			if (paramName = params.shift()) {
				Array.prototype.push.apply(result, paramName);
			}
		}
	}

	body.push([Constants.AST_RETURN, startExpression(lex)]);

	ctx.macroExit();
	ctx.scopeExit();
	result[1] = extractReferences(body);

	return result;
}

const startExpression = (lex: Tokenizer): any => {
	return (
		lex.testToken(Tokens.ARROW) ||
			lex.testToken(Tokens.ID, Tokens.ARROW) ||
			lex.testToken(Tokens.LPAREN, Tokens.RPAREN) ||
			lex.testToken(Tokens.LPAREN, Tokens.ID, Tokens.COMMA) ||
			lex.testToken(Tokens.LPAREN, Tokens.ID, Tokens.RPAREN, Tokens.ARROW) ?
			macroExpression(lex) : ternaryExpression(lex)
	);
}

const expressionStatement = (lex: Tokenizer) => {
	if (lex.nextToken(Tokens.BLOCK_END)) return [T_NOP];
	const expression = startExpression(lex);
	return lex.nextToken(Tokens.BLOCK_END) ? expression : parserException(lex);
}

const ifStatement = (lex: Tokenizer) => {
	const result: any[] = [Constants.AST_IF];
	do {
		result.push(startExpression(lex));
		if (!lex.nextToken(Tokens.BLOCK_END)) parserException(lex);
		ctx.scopeEnter();
		result.push(nodeListStatement(lex), result.pop());
		ctx.scopeExit();
	} while (lex.nextToken(Tokens.ELSEIF));
	if (lex.nextToken(Tokens.ELSE)) {
		if (!lex.nextToken(Tokens.BLOCK_END))
			parserException(lex);
		ctx.scopeEnter();
		result.push(nodeListStatement(lex))
		ctx.scopeExit();
	}
	return (
		lex.nextToken(Tokens.SLASH, Tokens.IF, Tokens.BLOCK_END) ?
			result : parserException(lex)
	);
}

const varStatement = (lex: Tokenizer) => {

	let name, value, result: any = [T_ARRAY];

	if (!lex.testToken(Tokens.ID, [Tokens.ARROW, Tokens.LPAREN, Tokens.EQ])) {
		name = (lex.nextToken(Tokens.ID) || parserException(lex)).value;
		if (!lex.nextToken(Tokens.BLOCK_END)) parserException(lex);
		name = ctx.setVar(name, value = nodesStatement(lex));
		if (name >= 0) result = [Constants.AST_VAR, value, name];
		if (!lex.nextToken(Tokens.SLASH, Tokens.VAR)) parserException(lex);
	}

	else do {
		name = ctx.setVar((lex.nextToken(Tokens.ID) || parserException(lex)).value, value = (
			lex.nextToken(Tokens.EQ) ? startExpression(lex) :
				lex.testToken([Tokens.ARROW, Tokens.LPAREN]) ? macroExpression(lex) :
					parserException(lex)
		));
		if (name >= 0) result.push([Constants.AST_VAR, value, name]);
	} while (lex.nextToken(Tokens.COMMA));

	return lex.nextToken(Tokens.BLOCK_END) ? result : parserException(lex);
}

const suppressStatement = (lex: Tokenizer) => {
	const result = [Constants.AST_SUPPRESS, startExpression(lex)];
	return lex.nextToken(Tokens.BLOCK_END) ? result : parserException(lex);
}

const whileStatement = (lex: Tokenizer) => {

	let label;
	const result = [Constants.AST_WHILE, null];

	if (!lex.testToken([Tokens.BLOCK_END, Tokens.AS]))
		result.push(startExpression(lex));

	if (lex.nextToken(Tokens.AS)) {
		label = (lex.nextToken(Tokens.ID) || parserException(lex)).value;
		if (Utils.isNumber(ctx.loopGet(label))) parserException(lex, E_DUPLICATE_LABEL(label));
	}

	if (!lex.nextToken(Tokens.BLOCK_END)) parserException(lex);

	ctx.scopeEnter();
	ctx.loopEnter(label);
	ctx.setVar('self');
	result[1] = nodeListStatement(lex);
	ctx.loopExit();
	ctx.scopeExit();

	return (
		lex.nextToken(Tokens.SLASH, Tokens.WHILE, Tokens.BLOCK_END) ?
			result : parserException(lex)
	);
}

const forStatement = (lex: Tokenizer) => {

	let expression;
	const result: any[] = [Constants.AST_FOR, null, null, null, null];

	if (expression = lex.nextToken(Tokens.ID)) {
		expression = expression.value;
		if (lex.nextToken(Tokens.COLON)) {
			result[1] = expression;
			result[2] = (lex.nextToken(Tokens.ID) || parserException(lex)).value;
			if (result[1] === result[2]) parserException(lex, E_KEY_VALUE_MUST_DIFFER);
		} else result[2] = expression;
	}


	if (!lex.nextToken(Tokens.IN)) parserException(lex);

	result[4] = startExpression(lex);

	if (lex.nextToken(Tokens.AS)) {
		expression = (lex.nextToken(Tokens.ID) || parserException(lex)).value;
		if (Utils.isNumber(ctx.loopGet(expression))) parserException(lex, E_DUPLICATE_LABEL(expression));
	} else expression = null;


	if (!lex.nextToken(Tokens.BLOCK_END)) parserException(lex);

	ctx.scopeEnter();
	ctx.loopEnter(expression);
	ctx.setVar('self');
	result[1] = ctx.setVar(result[1]);
	result[2] = ctx.setVar(result[2]);
	result[3] = nodeListStatement(lex);
	ctx.loopExit();
	ctx.scopeExit();

	while (lex.nextToken(Tokens.ELSEIF)) {
		expression = startExpression(lex);
		if (!lex.nextToken(Tokens.BLOCK_END)) parserException(lex);
		ctx.scopeEnter();
		result.push(nodeListStatement(lex), expression);
		ctx.scopeExit();
	}

	if (lex.nextToken(Tokens.ELSE)) {
		if (!lex.nextToken(Tokens.BLOCK_END)) parserException(lex);
		ctx.scopeEnter();
		result.push(nodeListStatement(lex));
		ctx.scopeExit();
	}

	return (
		lex.nextToken(Tokens.SLASH, Tokens.FOR, Tokens.BLOCK_END) ?
			result : parserException(lex)
	);
}

const macroStatement = (lex: Tokenizer) => {

	let paramName;
	const varName = (lex.nextToken(Tokens.ID) || parserException(lex)).value;
	const result: any[] = [Constants.AST_MACRO, null, null];
	const params = parseMacroParameters(lex);

	if (!lex.nextToken(Tokens.BLOCK_END)) parserException(lex);

	ctx.scopeEnter();
	ctx.macroEnter(result);
	ctx.loopEnter();
	ctx.setVar('self');

	if (params.length) {
		result.push(params.length / 2);
		while (params.length) {
			ctx.setVar(params.shift());
			if (paramName = params.shift()) {
				Array.prototype.push.apply(result, paramName);
			}
		}
	}

	result[2] = nodeListStatement(lex);


	ctx.macroExit();
	ctx.loopExit();
	ctx.scopeExit();

	result[1] = extractReferences(result[2]);

	return (
		lex.nextToken(Tokens.SLASH, Tokens.MACRO, Tokens.BLOCK_END) ?
			[Constants.AST_VAR, result, ctx.setVar(varName)] :
			parserException(lex)
	);
}

const returnStatement = (lex: Tokenizer) => {
	const result = [Constants.AST_RETURN];
	if (lex.nextToken(Tokens.BLOCK_END)) {
		result.push(nodesStatement(lex));
		if (!lex.nextToken(Tokens.SLASH, Tokens.RETURN))
			parserException(lex);
	} else result.push(startExpression(lex));
	return lex.nextToken(Tokens.BLOCK_END) ? result : parserException(lex);
}

const breakContinueStatement = (lex: Tokenizer, type: number) => {

	if (!ctx.loopGet()) parserException(lex,
		type === Constants.AST_BREAK ?
			E_ILLEGAL_BREAK : E_ILLEGAL_CONTINUE
	);

	let result;

	if (!lex.testToken(Tokens.BLOCK_END)) {
		if (!(result = lex.nextToken(Tokens.ID)))
			parserException(lex);
		if (Utils.isString(result = ctx.loopGet(result.value)))
			parserException(lex, E_UNDEFINED_LABEL(result));
	}

	return (
		lex.nextToken(Tokens.BLOCK_END) ?
			(result ? [type, result] : [type]) :
			parserException(lex)
	);
}

const templateStatement = (lex: Tokenizer) => {
	return (lex = lex.setIgnored(Tokens.SPACES)), (
		lex.nextToken(Tokens.IF) ? ifStatement(lex) :
			lex.nextToken(Tokens.FOR) ? forStatement(lex) :
				lex.nextToken(Tokens.VAR) ? varStatement(lex) :
					lex.nextToken(Tokens.WHILE) ? whileStatement(lex) :
						lex.nextToken(Tokens.MACRO) ? macroStatement(lex) :
							lex.nextToken(Tokens.RETURN) ? returnStatement(lex) :
								lex.nextToken(Tokens.BREAK) ? breakContinueStatement(lex, Constants.AST_BREAK) :
									lex.nextToken(Tokens.CONTINUE) ? breakContinueStatement(lex, Constants.AST_CONTINUE) :
										lex.nextToken(Tokens.SUPPRESS) ? suppressStatement(lex) :
											lex.testToken(Tokens.SLASH, Tokens.STATEMENT, Tokens.BLOCK_END) ? [T_BREAK] :
												lex.testToken(Tokens.STATEMENT) ? [T_BREAK] :
													expressionStatement(lex)
	);
}

const literalStatement = (lex: Tokenizer) => {
	lex = lex.setIgnored();
	let result = '';
	while (!lex.testToken([Tokenizer.T_EOF, Tokens.LITERAL_END])) result += lex.nextToken().value;
	return lex.nextToken(Tokens.LITERAL_END) ? result : parserException(lex);
}

const commentStatement = (lex: Tokenizer) => {
	while (!lex.testToken([Tokenizer.T_EOF, Tokens.CMT_END])) lex.nextToken();
	return lex.nextToken(Tokens.CMT_END) ? [T_NOP] : parserException(lex);
}

const astStatement = (lex: Tokenizer) => {
	lex = lex.setIgnored();
	const context = ctx;
	let result = [Constants.AST_NODELIST];
	ctx = new Context(ctx.baseURI);
	while (!lex.testToken([Tokenizer.T_EOF, Tokens.AST_END]) && parseStartStatement(lex, result));
	if (!lex.nextToken(Tokens.AST_END)) parserException(lex);
	result = Optimizer(result);
	ctx = context;
	return [Constants.AST_TREE, result];
}

const nodesStatement = (lex: Tokenizer, nested?: boolean) => {
	lex = lex.setIgnored();
	const result = [Constants.AST_NODES];
	ctx.scopeEnter(), ctx.loopEnter();
	while ((!nested || !lex.testToken(Tokens.BLOCK_END)) && parseStartStatement(lex, result));
	ctx.loopExit(), ctx.scopeExit();
	return (
		!nested || lex.nextToken(Tokens.BLOCK_END) ?
			Optimizer.compressNodeLists(result) : parserException(lex)
	);
}

const nodeListStatement = (lex: Tokenizer) => {
	lex = lex.setIgnored();
	const result = [Constants.AST_NODELIST];
	while (parseStartStatement(lex, result));
	return Optimizer.compressNodeLists(result);
}


const ParseTemplate = (template: string, baseURI: string) => {
	const lex = getTokenizer().init(template);
	ctx = new Context(baseURI);
	template = nodeListStatement(lex);
	return lex.testToken(Tokenizer.T_EOF) ? Optimizer(template) : parserException(lex);
}

const Parser = (template: string | any[], baseURI: string) => {
	if (Utils.isString(template)) {
		if (TPL_AST_REGEXP.test(template)) try {
			return JSON.parse(template);
		} catch (exception) { }
		return ParseTemplate(template, baseURI);
	}
	return (Utils.isArray(template) ? template : [Constants.AST_UNDEFINED]);
}

export default Parser;