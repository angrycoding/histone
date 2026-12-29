import FS from 'node:fs';

const { version } = JSON.parse(FS.readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));

const render = (Histone, template, thisObj) => Histone(template).render(thisObj);

const withTimeZone = async (timeZone, callback) => {
	const original = process.env.TZ;
	process.env.TZ = timeZone;
	try { return await callback(); }
	finally {
		if (original === undefined) delete process.env.TZ;
		else process.env.TZ = original;
	}
};

const withCurrentDate = async (now, callback) => {
	const OriginalDate = globalThis.Date;
	globalThis.Date = class extends OriginalDate {
		constructor(...args) { args.length ? super(...args) : super(now); }
	};
	try { return await callback(); }
	finally { globalThis.Date = OriginalDate; }
};

// loader that returns what was requested
const echo = (Histone, calls = []) => {
	Histone.setResourceLoader((uri, props) => {
		calls.push(uri);
		return JSON.stringify([uri, props.method, props.data]);
	});
	return calls;
};

export default [

	// version and default language come from the build
	async (Histone) => Histone.version === version,
	async (Histone) => await render(Histone, '{{global.version}}') === version,
	async (Histone) => await render(Histone, '{{global.server}}') === 'nodejs',
	async (Histone) => await render(Histone, '{{getMonthNameLong(1)}}') === 'January',

	async (Histone) => {
		Histone.setLanguage('ru');
		const ru = await render(Histone, '{{getMonthNameLong(1)}}');
		Histone.setLanguage('unknown');
		const same = await render(Histone, '{{getMonthNameLong(1)}}');
		Histone.setLanguage('en');
		return ru === 'Январь' && same === ru && await render(Histone, '{{getMonthNameLong(1)}}') === 'January';
	},

	// escape sequences
	async (Histone) => await render(Histone, String.raw`{{"\0\b\f\n\r\t\v\x41\u0042"}}`) === '\0\b\f\n\r\t\vAB',

	// GET data goes into the query string
	async (Histone) => {
		const calls = echo(Histone);
		await render(Histone, `{{loadText('http://a/b?x=1', [data: [q: 2]])}}`);
		return calls[0] === 'http://a/b?x=1&q=2';
	},
	async (Histone) => {
		const calls = echo(Histone);
		await render(Histone, `{{loadText('http://a/?x=a%20b&y=1+2', [data: ['k&': 'v=v']])}}`);
		return calls[0] === 'http://a/?x=a%20b&y=1%202&k%26=v%3Dv';
	},

	// cache respects method and data
	async (Histone) => {
		const calls = echo(Histone);
		const post = (q) => render(Histone, `{{loadText('http://a/', [method: 'POST', data: [q: ${q}]])}}`);
		return await post(1) !== await post(2) && await post(1) === await post(1) && calls.length === 2;
	},
	async (Histone) => {
		const calls = echo(Histone);
		await render(Histone, `{{loadJSON('http://a/', [data: 1])}}{{loadJSON('http://a/', [data: 2])}}{{loadJSON('http://a/', [data: 2])}}`);
		return calls.length === 2;
	},

	// the result doesn't depend on the timezone
	...['America/New_York', 'UTC', 'Asia/Tokyo'].map(timeZone => (Histone) => withTimeZone(timeZone, async () => (
		await render(Histone, '{{return getDayOfWeek(2026, 12, 24)}}') === 4 &&
		await render(Histone, '{{return getDayOfWeek(2026, 12, 27)}}') === 7 &&
		await render(Histone, '{{return getDayOfWeek(2026, 2, 29)}}') === undefined
	))),

	// the result doesn't depend on the current day of the month
	(Histone) => withCurrentDate('2026-03-31T10:00:00', () => {
		const date = new Date(2026, 1, 10, 1, 2, 3);
		return Histone.toJavaScript(new Histone.Date(date)).getTime() === date.getTime();
	}),

	// AM / PM
	...[[0, '12 AM am'], [11, '11 AM am'], [12, '12 PM pm'], [13, '1 PM pm'], [23, '11 PM pm']].map(([hour, expected]) => (
		async (Histone) => await render(Histone, `{{[year: 2026, month: 1, day: 1, hour: ${hour}]->toDate->toString('h A a')}}`) === expected
	)),

	// replace with macro: regexp without "g" flag and empty matches used to hang
	`{{return 'aba'->replace(/a/, => 'x') = 'xba'}}`,
	`{{return 'aba'->replace(/a/g, => 'x') = 'xbx'}}`,
	`{{return 'ab'->replace(/x*/g, => '-') = '-a-b-'}}`,
	`{{return 'aba'->replace(/b/, => [1, 2]) = 'a1 2a'}}`,
	`{{return 'aba'->replace(/b/, => undefined) = 'aa'}}`,

	// text printed before {{continue}} used to be lost
	async (Histone) => await render(Histone, '{{for x in [1, 2]}}{{x}}{{continue}}no{{/for}}') === '12',
	async (Histone) => await render(Histone, '{{for x in [1, 2]}}{{x}}{{break}}no{{/for}}') === '1',
	async (Histone) => await render(Histone, '{{while}}{{self.iteration}}{{if self.iteration = 2}}{{break}}{{/if}}{{continue}}{{/while}}') === '012',
	async (Histone) => await render(Histone, '{{for x in [1, 2] as outer}}{{for y in [1, 2]}}{{if y = 2}}{{continue outer}}{{/if}}{{x}}{{y}} {{/for}}{{/for}}') === '11 21 ',

	// getMethod returned a macro that did nothing
	`{{return 'string'->getMethod('slice')(1, 3) = 'tri'}}`,
	`{{return [1, 2]->getMethod('join')('-') = '1-2'}}`,
	`{{return 'string'->getMethod('length')() = 6}}`,

	// creating a template must not break stack traces of the application
	async (Histone) => {
		const original = Error.prepareStackTrace;
		Histone('x');
		return Error.prepareStackTrace === original;
	},

	// syntax errors are real errors
	async (Histone) => {
		try { Histone('\n{{', 'http://a/b'); }
		catch (error) {
			return (
				error instanceof Error &&
				error.name === 'HistoneSyntaxError' &&
				error.baseURI === 'http://a/b' &&
				error.lineNumber === 2 &&
				String(error) === error.message
			);
		}
	},

	// state used to be lost when the template returned from the loop, so "require" cached the wrong result
	async (Histone) => {
		const { state } = await Histone('{{for x in this}}{{return x}}{{/for}}').renderWithState([1]);
		return state === Histone.V_DIRTY;
	},

	// undefined arguments used to move to the end of the list
	async (Histone) => {
		Histone.register(Histone.Global.prototype, 'last', (self, args) => args.length + ':' + args[1]);
		return await Histone.invoke(Histone.global, 'last', undefined, 'x') === '2:x';
	},

	// objects without prototype (from Express, node:querystring) used to throw an error
	async (Histone) => {
		const data = Object.assign(Object.create(null), { a: 1, b: Object.assign(Object.create(null), { c: 2 }) });
		return await Histone('{{this.a}}{{this.b.c}}').render(data, Histone.R_STRING) === '12';
	},

	// same with the names from Object.prototype
	async (Histone) => await Histone('{{this.hasOwnProperty}}{{this.a}}').render({ hasOwnProperty: 1, a: 2 }, Histone.R_STRING) === '12',
	async (Histone) => await Histone('{{var hasOwnProperty = 1}}{{var a = 2}}{{hasOwnProperty}}{{a}}').render(Histone.R_STRING) === '12',
	async (Histone) => await Histone('{{[hasOwnProperty: 1, a: 2]->toJSON}}').render(Histone.R_STRING) === '{"hasOwnProperty":1,"a":2}'

];
