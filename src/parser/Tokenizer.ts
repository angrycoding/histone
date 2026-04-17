const
	T_EOF = -1,
	T_ERROR = -2,
	REGEXP_ESCAPE = /([.?*+^$[\]\\(){}|-])/g;

const escapeExpression = (expression: string | RegExp) => {
	return '(' + (
		expression instanceof RegExp ?
			expression.toString().split('/').slice(1, -1).join('/') :
			String(expression).replace(REGEXP_ESCAPE, '\\$1')
	) + ')';
}

const compareToken = (token: any, selector: any) => {
	let fragment;
	const type = token.type;
	if (!(selector instanceof Array)) selector = [selector];
	for (let c = 0; c < selector.length; c++) {
		fragment = selector[c];
		if (type instanceof Array ? type.indexOf(fragment) !== -1 : fragment === type) return true;
	}
}

class Tokenizer {

	private buffer: any[];
	private inputStr: string;
	private inputLen: number;
	private ignoredTokens: any;
	private tokenIds: any[];
	private regexp: RegExp;

	static readonly T_EOF = T_EOF;

	constructor(...args: any[]) {

		this.buffer = [];
		this.inputStr = '';
		this.inputLen = 0;
		this.ignoredTokens = null;

		const exprs: string[] = [];
		const tokenIds = this.tokenIds = [] as any[];

		for (let c = 0; c < args.length; c += 2) {
			tokenIds.push(args[c]);
			exprs.push(escapeExpression(args[c + 1]));
		}

		this.regexp = new RegExp(exprs.join('|'), 'g');
	}

	init = (inputStr: string, ...ignoredTokens: any[]) => {
		this.regexp.lastIndex = 0;
		this.buffer.splice(0, Infinity);
		this.inputStr = inputStr;
		this.inputLen = inputStr.length;
		this.ignoredTokens = (ignoredTokens.length ? ignoredTokens : null);
		return this;
	}

	setIgnored(...newIgnoredTokens: any[]) {

		const oldIgnoredTokens = this.ignoredTokens;

		if (newIgnoredTokens.length) {
			newIgnoredTokens = newIgnoredTokens.sort();
			if (oldIgnoredTokens && String(oldIgnoredTokens) === String(newIgnoredTokens)) {
				return this;
			}
		}

		else {
			if (oldIgnoredTokens === null) return this;
			newIgnoredTokens = null as any;
		}

		const child = Object.create(this);
		child.ignoredTokens = newIgnoredTokens;
		return child;
	}

	isIgnored(token: any) {
		const ignoredTokens = this.ignoredTokens;
		return (ignoredTokens && compareToken(token, ignoredTokens));
	}

	private readTokenToBuffer() {

		let matchObj: any, matchStr: any, checkIndex = this.inputLen;

		const buffer = this.buffer,
			regexp = this.regexp,
			startPos = regexp.lastIndex;

		if (startPos >= checkIndex)

			// return T_EOF if we reached end of file
			buffer.push({ type: T_EOF, pos: checkIndex });

		else if (matchObj = regexp.exec(matchStr = this.inputStr)) {

			// check if we have T_ERROR token
			if (startPos < (checkIndex = matchObj.index)) {
				buffer.push({
					type: T_ERROR, pos: startPos,
					value: matchStr.slice(startPos, checkIndex)
				});
			}

			while (matchObj.pop() === undefined);

			buffer.push({
				type: this.tokenIds[matchObj.length - 1],
				pos: checkIndex,
				value: matchObj[0]
			});

		}

		// return T_ERROR token in case if we couldn't match anything
		else (regexp.lastIndex = checkIndex, buffer.push({
			type: T_ERROR, pos: startPos,
			value: matchStr.slice(startPos)
		}));
	}

	private getTokenFromBuffer(offset: number) {
		const buffer = this.buffer;
		let toRead = offset - buffer.length + 1;
		while (toRead-- > 0) this.readTokenToBuffer();
		return buffer[offset];
	}

	private getAnyToken(consume: boolean) {
		let token: any, offset = 0;
		const buffer = this.buffer;
		if (consume) while (token = this.getTokenFromBuffer(0), buffer.shift(), this.isIgnored(token));
		else while (token = this.getTokenFromBuffer(offset++), this.isIgnored(token));
		return token;
	}

	private getSpecificToken(selector: any, consume: boolean) {

		let token: any, index = 0, offset = 0;

		const x: any[] = [],
			length = selector.length;

		for (; ;) if (compareToken(
			token = this.getTokenFromBuffer(offset++),
			selector[index]
		)) {
			x.push(token);
			if (++index >= length) break;
		}

		else if (!this.isIgnored(token)) return;

		if (!consume) return true;

		const buffer = this.buffer;
		while (offset--) buffer.shift();

		return (x.length === 1 ? x[0] : x);
	}

	private getCharFromBuffer(offset: number) {
		return (offset >= this.inputLen ? T_EOF : this.inputStr[offset]);
	}

	getOffset() {
		const buffer = this.buffer;
		return (buffer.length ? buffer[0].pos : this.regexp.lastIndex);
	}

	setOffset(offset: number) {
		const checkIndex = this.inputLen;
		this.buffer.splice(0, Infinity);
		this.regexp.lastIndex = (
			offset >= checkIndex ?
				checkIndex : offset
		);
		return this;
	}

	nextChar() {
		const offset = this.getOffset(), result = this.getCharFromBuffer(offset);
		return this.setOffset(offset + 1), result;
	}

	nextToken(...args: any[]) {
		return (
			args.length ?
				this.getSpecificToken(args, true) :
				this.getAnyToken(true)
		);
	}

	testToken(...args: any[]) {
		return (
			args.length ?
				this.getSpecificToken(args, false) :
				this.getAnyToken(false)
		);
	}

	getCurrentLineNumber() {

		let code: any, pos = -1, lineNumber = 1,
			inputStr = this.inputStr,
			tokenPos = this.getOffset();

		while (++pos < tokenPos) {
			code = inputStr.charCodeAt(pos);
			if (code === 10 || code === 13) {
				lineNumber++;
			}
		}

		return lineNumber;

	}
}

export default Tokenizer;