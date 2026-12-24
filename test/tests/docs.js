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
		const test = async (Histone) => {
			const result = await Histone(`{{return (${unescape(expression)})}}`).render();
			return Histone.toJSON(result) === unescape(expected);
		};
		test.toString = () => `${expression} = ${expected}`;
		return test;
	});
