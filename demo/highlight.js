// Highlights Histone and JSON for the editors of the demo page.

const escape = (text) => text.replace(/[&<>]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[char]));
const span = (type, text) => (type ? `<span class="t-${type}">${escape(text)}</span>` : escape(text));

const KEYWORDS = 'if|elseif|else|for|in|as|while|var|macro|return|break|continue';
const CONSTANTS = 'true|false|null|undefined';
const VARIABLES = 'this|self|global';

const TEXT = [
	['comment', /\{\{\*[^]*?(?:\*\}\}|$)/y],
	['string', /\{\{%[^]*?(?:%\}\}|$)/y],
	['open', /\{\{[#@]?/y],
	['close', /\}\}/y],
	['comment', /<!--[^]*?(?:-->|$)/y],
	['tag', /<\/?[a-z][\w-]*|\/?>/yi],
	['', /[^{}<>/]+|[^]/y]
];

const EXPRESSION = [
	['comment', /\{\{\*[^]*?(?:\*\}\}|$)/y],
	['string', /\{\{%[^]*?(?:%\}\}|$)/y],
	['open', /\{\{/y],
	['close', /[#@]?\}\}/y],
	['string', /"(?:\\[^]|[^"\\])*(?:"|$)|'(?:\\[^]|[^'\\])*(?:'|$)/y],
	['method', /->\s*[a-z_$][\w$]*/yi],
	['property', /\.[a-z_$][\w$]*/yi],
	['number', /0x[\da-f]+|0b[01]+|(?:\d*\.)?\d+(?:e[+-]?\d+)?/yi],
	['keyword', new RegExp(`(?:${KEYWORDS})\\b`, 'y')],
	['constant', new RegExp(`(?:${CONSTANTS})\\b`, 'y')],
	['variable', new RegExp(`(?:${VARIABLES})\\b`, 'y')],
	['call', /[a-z_$][\w$]*(?=\s*\()/yi],
	['name', /[a-z_$][\w$]*/yi],
	['space', /\s+/y],
	['operator', /=>|[<>!]=|&&|\|\||<<|>>|[^]/y]
];

// slash starts a regular expression unless it goes after a value
const REGEXP = /\/(?![/*\s])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n[])+\/[gim]*/y;
const VALUES = ['string', 'number', 'constant', 'variable', 'call', 'name', 'method', 'property', 'regexp', 'end'];
const PLAIN = ['name', 'space', 'operator', 'end'];

const match = (rules, source, index) => {
	for (const [type, rule] of rules) {
		rule.lastIndex = index;
		const found = rule.exec(source);
		if (found) return [type, found[0]];
	}
};

export const highlightHistone = (source) => {

	// text can contain expressions, and expressions can contain {{ blocks of text }}
	const modes = [TEXT];
	let result = '', index = 0, previous = '';

	while (index < source.length) {

		const mode = modes.at(-1);
		let type, value;

		if (mode === EXPRESSION && source[index] === '/' && !VALUES.includes(previous)) {
			REGEXP.lastIndex = index;
			const found = REGEXP.exec(source);
			// {{/if}}
			if (found && !source.slice(0, index).endsWith('{{')) [type, value] = ['regexp', found[0]];
		}

		if (!type) [type, value] = match(mode, source, index);
		if (type === 'operator' && /[)\]]/.test(value)) type = 'end';

		if (type === 'open') modes.push(mode === TEXT ? EXPRESSION : TEXT);
		else if (type === 'close') {
			if (modes.length > 1) modes.pop();
			else type = '';
		}

		result += span(type === 'open' || type === 'close' ? 'brace' : PLAIN.includes(type) ? '' : type, value);
		index += value.length;
		if (type !== 'space' && type !== 'comment') previous = type;
	}

	return result;
};

const JSON_TOKEN = /("(?:\\.|[^"\\\n])*"?)(\s*:)?|(-?\d+(?:\.\d+)?(?:e[+-]?\d+)?)|(true|false|null)|[^"\d\-tfn]+|[^]/gi;

export const highlightJSON = (source) => source.replace(JSON_TOKEN, (all, string, colon, number, constant) => (
	string ? span(colon ? 'property' : 'string', string) + (colon || '') :
		number ? span('number', number) : constant ? span('constant', constant) : escape(all)
));
