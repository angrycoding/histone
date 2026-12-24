import FS from 'node:fs';
import demos from '../../demo/demos.js';
import { applyChange } from '../../demo/data.js';
import { highlightHistone, highlightJSON } from '../../demo/highlight.js';

const read = (file) => FS.readFileSync(new URL(`../../demo/demos/${file}`, import.meta.url), 'utf8');

const render = (Histone, id, data = JSON.parse(read(`${id}.json`))) => (
	Histone(read(`${id}.tpl`)).render(data, Histone.R_STRING)
);

const unescape = (text) => text.replace(/&quot;/g, '"').replace(/&#34;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const stripTags = (html) => unescape(html.replace(/<[^>]*>/g, ''));
const changes = (html) => [...html.matchAll(/data-set=(?:"([^"]*)"|'([^']*)')/g)].map(([, a, b]) => JSON.parse(unescape(a ?? b)));

const weather = JSON.stringify({
	current: { temperature_2m: 4.6, weather_code: 0 },
	daily: { time: ['2026-01-05'], weather_code: [95], temperature_2m_max: [6.2], temperature_2m_min: [-1.4] }
});

export default [

	// every demo works with its own data, and all data-set attributes are correct
	...demos.map(({ id }) => async (Histone) => {
		Histone.setResourceLoader(() => weather);
		const html = await render(Histone, id);
		changes(html);
		return html.trim().length > 100 && !html.includes('undefined') && !html.includes('NaN');
	}),

	// calendar: every month from the past to the future has correct title and days
	async (Histone) => {
		for (const offset of [-1200, -25, -12, -1, 0, 1, 2, 11, 12, 14, 1200]) {
			const now = new Date();
			const month = new Date(now.getFullYear(), now.getMonth() + offset, 1);
			const html = await render(Histone, 'calendar', offset);
			const title = month.toLocaleString('en', { month: 'long' }) + ' ' + month.getFullYear();
			const first = new Date(month.getFullYear(), month.getMonth(), 1 - (month.getDay() + 6) % 7);
			const expected = Array.from({ length: 42 }, (_, day) => (
				new Date(first.getFullYear(), first.getMonth(), first.getDate() + day).getDate()
			));
			const days = [...html.matchAll(/<div class="[a-z]*">(\d+)<\/div>/g)].map(([, day]) => Number(day));
			if (!html.includes(`<h1>${title}</h1>`) || String(days) !== String(expected)) return false;
			if (html.includes('class="today"') !== (offset === 0)) return false;
		}
		return true;
	},

	// game of life: blinker rotates, and block stays the same
	async (Histone) => {
		const next = async (data) => changes(await render(Histone, 'life', data)).at(-1);
		const second = await next({ play: false, generation: 0, cells: ['.......', '.......', '..###..', '.......', '.......'] });
		const third = await next({ play: false, ...second });
		const block = ['....', '.##.', '.##.', '....'];
		return (
			second.generation === 1 &&
			second.cells.join() === '.......,...#...,...#...,...#...,.......' &&
			third.cells.join() === '.......,.......,..###..,.......,.......' &&
			(await next({ play: true, generation: 5, cells: block })).cells.join() === block.join()
		);
	},

	async (Histone) => (await render(Histone, 'typescript', [{ a: 1 }, { a: 'x', b: [] }])) === (
		'export type Root = ({\n\ta: number | string;\n\tb?: unknown[];\n})[];\n'
	),
	async (Histone) => (await render(Histone, 'typescript', null)) === 'export type Root = null;\n',

	async (Histone) => {
		const html = await render(Histone, 'order');
		return html.includes('Ann &lt;3') && ['€22.50', '€24.00', '€4.65', '€4.90', '€46.75'].every(price => html.includes(price));
	},

	async (Histone) => {
		Histone.setResourceLoader(() => weather);
		const html = await render(Histone, 'weather', { Berlin: [1, 2] });
		return html.includes('☀️ 5°') && html.includes('⛈️') && html.includes('-1°');
	},

	// highlighting never changes the text
	() => demos.every(({ id }) => (
		stripTags(highlightHistone(read(`${id}.tpl`))) === read(`${id}.tpl`) &&
		stripTags(highlightJSON(read(`${id}.json`))) === read(`${id}.json`)
	)),
	() => ['{{', '}}', '{{"', "{{'a\\", '{{* a', '{{% a', '{{/', '{{a->', '<', '{{x => {{', '{"a', '-'].every(source => (
		stripTags(highlightHistone(source)) === source && stripTags(highlightJSON(source)) === source
	)),
	() => !highlightHistone('{{a / 2 / b}}').includes('t-regexp'),
	() => highlightHistone('{{a->replace(/[/}]{2}/g, 1)}}').includes('<span class="t-regexp">/[/}]{2}/g</span>'),
	() => highlightHistone('{{if a}}if{{/if}}').split('t-keyword').length === 3,

	// data-set
	() => applyChange({ a: 1 }, 5) === 5,
	() => applyChange(5, { a: 1 }).a === 1,
	() => JSON.stringify(applyChange({ a: 1, b: { c: [1, 2] } }, { a: 2, 'b.c.1': 3 })) === '{"a":2,"b":{"c":[1,3]}}',
	() => { applyChange({}, JSON.parse('{"__proto__.x": 1, "constructor.prototype.x": 1}')); return {}.x === undefined; }

];
