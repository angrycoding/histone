// checks the examples from the table of built-in methods

import FS from 'node:fs';

const PATH = new URL('../../docs/language/Built-in-methods.md', import.meta.url);
const EXAMPLE = /\| `((?:\\\||[^|])+)` \| `((?:\\\||[^|])+)` \|$/;
const unescape = (value) => value.replace(/\\\|/g, '|');

export default FS.readFileSync(PATH, 'utf8')
	.split('\n')
	.map(line => line.match(EXAMPLE))
	.filter(Boolean)
	.map(([, expression, expected]) => {
		const test = (Histone, ret) => {
			Histone(`{{return (${unescape(expression)})}}`).render(result => {
				ret(Histone.toJSON(result) === unescape(expected));
			});
		};
		test.toString = () => `${expression} = ${expected}`;
		return test;
	});
