import FS from 'node:fs';

const { version } = JSON.parse(FS.readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));

const render = (Histone, template, thisObj) => {
	let result;
	Histone(template).render(value => { result = value; }, thisObj);
	return result;
};

const withTimeZone = (timeZone, callback) => {
	const original = process.env.TZ;
	process.env.TZ = timeZone;
	try { return callback(); }
	finally {
		if (original === undefined) delete process.env.TZ;
		else process.env.TZ = original;
	}
};

const withCurrentDate = (now, callback) => {
	const OriginalDate = globalThis.Date;
	globalThis.Date = class extends OriginalDate {
		constructor(...args) { args.length ? super(...args) : super(now); }
	};
	try { return callback(); }
	finally { globalThis.Date = OriginalDate; }
};

// loader that returns what was requested
const echo = (Histone, calls = []) => {
	Histone.setResourceLoader((uri, ret, props) => {
		calls.push(uri);
		ret(JSON.stringify([uri, props.method, props.data]));
	});
	return calls;
};

export default [

	// version and default language come from the build
	(Histone, ret) => ret(Histone.version === version),
	(Histone, ret) => ret(render(Histone, '{{global.version}}') === version),
	(Histone, ret) => ret(render(Histone, '{{global.server}}') === 'nodejs'),
	(Histone, ret) => ret(render(Histone, '{{getMonthNameLong(1)}}') === 'January'),

	(Histone, ret) => {
		Histone.setLanguage('ru');
		const ru = render(Histone, '{{getMonthNameLong(1)}}');
		Histone.setLanguage('unknown');
		const same = render(Histone, '{{getMonthNameLong(1)}}');
		Histone.setLanguage('en');
		ret(ru === 'Январь' && same === ru && render(Histone, '{{getMonthNameLong(1)}}') === 'January');
	},

	// escape sequences
	(Histone, ret) => ret(render(Histone, String.raw`{{"\0\b\f\n\r\t\v\x41\u0042"}}`) === '\0\b\f\n\r\t\vAB'),

	// GET data goes into the query string
	(Histone, ret) => {
		const calls = echo(Histone);
		render(Histone, `{{loadText('http://a/b?x=1', [data: [q: 2]])}}`);
		ret(calls[0] === 'http://a/b?x=1&q=2');
	},
	(Histone, ret) => {
		const calls = echo(Histone);
		render(Histone, `{{loadText('http://a/?x=a%20b&y=1+2', [data: ['k&': 'v=v']])}}`);
		ret(calls[0] === 'http://a/?x=a%20b&y=1%202&k%26=v%3Dv');
	},

	// cache respects method and data
	(Histone, ret) => {
		const calls = echo(Histone);
		const post = (q) => render(Histone, `{{loadText('http://a/', [method: 'POST', data: [q: ${q}]])}}`);
		ret(post(1) !== post(2) && post(1) === post(1) && calls.length === 2);
	},
	(Histone, ret) => {
		const calls = echo(Histone);
		render(Histone, `{{loadJSON('http://a/', [data: 1])}}{{loadJSON('http://a/', [data: 2])}}{{loadJSON('http://a/', [data: 2])}}`);
		ret(calls.length === 2);
	},

	// the result doesn't depend on the timezone
	...['America/New_York', 'UTC', 'Asia/Tokyo'].map(timeZone => (Histone, ret) => ret(withTimeZone(timeZone, () => (
		render(Histone, '{{return getDayOfWeek(2026, 12, 24)}}') === 4 &&
		render(Histone, '{{return getDayOfWeek(2026, 12, 27)}}') === 7 &&
		render(Histone, '{{return getDayOfWeek(2026, 2, 29)}}') === undefined
	)))),

	// the result doesn't depend on the current day of the month
	(Histone, ret) => ret(withCurrentDate('2026-03-31T10:00:00', () => {
		const date = new Date(2026, 1, 10, 1, 2, 3);
		return Histone.toJavaScript(new Histone.Date(date)).getTime() === date.getTime();
	})),

	// AM / PM
	...[[0, '12 AM am'], [11, '11 AM am'], [12, '12 PM pm'], [13, '1 PM pm'], [23, '11 PM pm']].map(([hour, expected]) => (
		(Histone, ret) => ret(render(Histone, `{{[year: 2026, month: 1, day: 1, hour: ${hour}]->toDate->toString('h A a')}}`) === expected)
	)),

	// replace with macro: regexp without "g" flag and empty matches used to hang
	`{{return 'aba'->replace(/a/, => 'x') = 'xba'}}`,
	`{{return 'aba'->replace(/a/g, => 'x') = 'xbx'}}`,
	`{{return 'ab'->replace(/x*/g, => '-') = '-a-b-'}}`,
	`{{return 'aba'->replace(/b/, => [1, 2]) = 'a1 2a'}}`,
	`{{return 'aba'->replace(/b/, => undefined) = 'aa'}}`,

	// text printed before {{continue}} used to be lost
	(Histone, ret) => ret(render(Histone, '{{for x in [1, 2]}}{{x}}{{continue}}no{{/for}}') === '12'),
	(Histone, ret) => ret(render(Histone, '{{for x in [1, 2]}}{{x}}{{break}}no{{/for}}') === '1'),
	(Histone, ret) => ret(render(Histone, '{{while}}{{self.iteration}}{{if self.iteration = 2}}{{break}}{{/if}}{{continue}}{{/while}}') === '012'),
	(Histone, ret) => ret(render(Histone, '{{for x in [1, 2] as outer}}{{for y in [1, 2]}}{{if y = 2}}{{continue outer}}{{/if}}{{x}}{{y}} {{/for}}{{/for}}') === '11 21 '),

	// getMethod returned a macro that did nothing
	`{{return 'string'->getMethod('slice')(1, 3) = 'tri'}}`,
	`{{return [1, 2]->getMethod('join')('-') = '1-2'}}`,
	`{{return 'string'->getMethod('length')() = 6}}`,

	// creating a template must not break stack traces of the application
	(Histone, ret) => {
		const original = Error.prepareStackTrace;
		Histone('x');
		ret(Error.prepareStackTrace === original);
	},

	// syntax errors are real errors
	(Histone, ret) => {
		try { Histone('\n{{', 'http://a/b'); }
		catch (error) {
			ret(
				error instanceof Error &&
				error.name === 'HistoneSyntaxError' &&
				error.baseURI === 'http://a/b' &&
				error.lineNumber === 2 &&
				String(error) === error.message
			);
		}
	}

];
