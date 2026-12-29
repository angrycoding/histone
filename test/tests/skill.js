// checks the guide for AI agents: mistakes from the table are really mistakes, and all listed methods exist

import FS from 'node:fs';

const read = (path) => FS.readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
const skill = read('skills/histone/SKILL.md');

const print = async (Histone, expression) => {
	try { return await Histone(`{{${expression}}}`).render(Histone.R_STRING); }
	catch (exception) { return exception.name; }
};

const mistakes = [...skill.matchAll(/^\| `(.+?)` \| `(.+?)` \| `(.+?)` \|/gm)];
const methods = [...skill.matchAll(/^- ([\w ]+): `([\w ]+)`$/gm)];
const documented = read('docs/language/Built-in-methods.md');

export default [
	() => mistakes.length === 8 && methods.length === 8,
	...mistakes.map(([, wrong, right, result]) => async (Histone) => (
		await print(Histone, wrong) !== result &&
		await print(Histone, right.replaceAll('\\|', '|')) === result
	)),
	() => methods.flatMap(([, , names]) => names.split(' ')).every(name => (
		new RegExp(`^\\| [^|]*\\b${name}\\b[^|]*\\|`, 'm').test(documented)
	)),
	async (Histone) => {
		const [, example] = skill.match(/```smarty\n([^]*?)```/);
		const text = await Histone(example).render(Histone.R_STRING);
		return text.trim().split(/\s*\n\s*/).join('|') === 'Ann|0 of 1: a|1 of 1: b|a=1 b=2|$5|4, 6';
	}
];
