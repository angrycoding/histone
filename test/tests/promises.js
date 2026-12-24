const delay = (value, time = 1) => new Promise(resolve => setTimeout(() => resolve(value), time));

const fails = async (callback, message = '') => {
	try { await callback(); }
	catch (error) { return error instanceof Error && error.message.includes(message); }
	return false;
};

const CALLBACKS = 'callbacks are not supported';

export default [

	// asynchronous handlers
	async (Histone) => {
		Histone.register(Histone.Global.prototype, 'slow', async (self, args) => delay(args[0]));
		return await Histone('{{slow(1)}}{{slow(2) + slow(3)}}{{[3, 4]->map(x => slow(x * 2))}}').render() === '156 8';
	},
	async (Histone) => {
		Histone.register(Histone.Global.prototype, 'thenable', () => ({ then: (resolve) => resolve({ a: 1 }) }));
		return await Histone('{{thenable.a}}').render() === '1';
	},
	async (Histone) => {
		Histone.register(Histone.Global.prototype, 'dirty', async () => new Histone.Result('x', Histone.V_DIRTY));
		const { value, state } = await Histone('{{dirty}}').renderWithState();
		return value === 'x' && state === Histone.V_DIRTY;
	},

	// all methods of the array work with asynchronous macros, one item after another
	...[
		['some(x => slow(x > 2))', 'true'],
		['every(x => slow(x > 2))', 'false'],
		['filter(x => slow(x > 1))', '[3,2]'],
		['find(x => slow(x < 3))', '1'],
		['find(x => slow(x < 3), true)', '"1"'],
		['group(x => slow(x % 2))', '{"1":[3,1],"0":[2]}'],
		['sort((a, b) => slow(a > b))', '[1,2,3]'],
		['reduce((a, b) => slow(a + b), 10)', '16'],
	].map(([method, expected]) => async (Histone) => {
		Histone.register(Histone.Global.prototype, 'slow', (self, args) => delay(args[0]));
		return Histone.toJSON(await Histone(`{{return [3, 1, 2]->${method}}}`).render()) === expected;
	}),
	async (Histone) => {
		Histone.register(Histone.Global.prototype, 'slow', (self, args) => delay(args[0]));
		return await Histone(`{{'a1b2'->replace(/[0-9]/g, x => slow('<' + x + '>'))}}`).render() === 'a<1>b<2>';
	},
	async (Histone) => {
		let calls = 0;
		Histone.register(Histone.Global.prototype, 'ready', () => delay(++calls === 3));
		return await Histone('{{wait(=> ready, => self.iteration)}}').render() === '2';
	},

	// errors
	async (Histone) => {
		Histone.register(Histone.Global.prototype, 'broken', async () => { throw new Error('broken'); });
		return fails(() => Histone('{{for x in [1]}}{{broken}}{{/for}}').render(), 'broken');
	},
	async (Histone) => {
		Histone.register(Histone.Global.prototype, 'broken', () => { throw new Error('broken'); });
		return fails(() => Histone.invoke(Histone.global, 'broken'), 'broken');
	},
	async (Histone) => {
		class Test { }
		Histone.register(Test.prototype, 'toString', async () => 'x');
		return fails(() => Histone('{{this}}').render(new Test), 'is asynchronous');
	},

	// synchronous calls
	(Histone) => Histone.invokeSync([1, 2], 'join', '-') === '1-2',
	(Histone) => Histone.invokeSync('a', 'split', Histone.R_JS) instanceof Array,
	(Histone) => fails(() => Histone.invokeSync([1], 'map', new Histone.Macro([], null, null)), 'is asynchronous'),
	async (Histone) => {
		class Test extends Histone.Array { }
		Histone.register(Test.prototype, 'toString', self => '<' + Histone.invokeSync(self, [Histone.Array.prototype, 'toString']) + '>');
		const test = new Test;
		test.set('a');
		return await Histone('{{this}}{{this->toString}}').render(test) === '<a><a>';
	},

	// callbacks must not be silently ignored
	(Histone) => fails(() => Histone('x').render(() => { }), CALLBACKS),
	(Histone) => fails(() => Histone.invoke([], 'toJSON', () => { }), CALLBACKS),
	(Histone) => fails(() => Histone.loadText('x', () => { }), CALLBACKS),
	(Histone) => fails(() => Histone.register({}, 'x', (self, args, scope, ret) => ret()), CALLBACKS),
	(Histone) => fails(() => Histone.setResourceLoader((uri, ret, props) => ret()), CALLBACKS),

	// macro as a function
	async (Histone) => {
		const sum = await Histone('{{return (a, b) => a + b}}').render(Histone.R_JS);
		return await sum(1, 2) === 3 && fails(() => sum(1, () => { }), CALLBACKS);
	},
	async (Histone) => {
		const macro = await Histone('{{return => self.arguments->length}}').render(Histone.R_JS);
		return await macro() === 0;
	},

	// deep recursion works, endless recursion is an error
	async (Histone) => await Histone(
		'{{macro f(n)}}{{return n < 1 ? 0 : self.callee(n - 1) + 1}}{{/macro}}{{return f(5000)}}'
	).render() === 5000,
	(Histone) => fails(() => Histone('{{(n => self.callee(n + 1))(1)}}').render(), 'depth'),
	(Histone) => {
		Histone.setResourceLoader(() => `{{require('a')}}`);
		return fails(() => Histone.require('a'), 'depth');
	},

	// loading
	(Histone) => Histone.loadText('a') instanceof Promise,
	async (Histone) => await Histone.loadText('a') === undefined && await Histone.loadText() === undefined,
	async (Histone) => {
		Histone.setResourceLoader(uri => delay(`{"uri": "${uri}"}`));
		return (
			await Histone.loadText('a') === '{"uri": "a"}' &&
			(await Histone.loadJSON('a')).get('uri') === 'a' &&
			(await Histone.loadJSON('a', Histone.R_JS)).uri === 'a' &&
			await Histone(`{{loadJSON('b').uri}}`, 'http://host/a').render() === 'http://host/b'
		);
	},
	async (Histone) => {
		Histone.setResourceLoader(() => 'x({"a": 1});');
		return (await Histone.loadJSON('a')).get('a') === 1;
	},
	async (Histone) => {
		let calls = 0;
		Histone.setResourceLoader(() => delay(String(++calls)));
		const same = await Promise.all([1, 2, 3].map(() => Histone.loadText('a')));
		const noCache = await Histone.loadText('a', { cache: false });
		const { state } = await Histone(`{{loadText('a', [cache: false])}}`).renderWithState();
		Histone.clearCache();
		const cleared = await Histone.loadText('a');
		Histone.setCache(false);
		await Histone.loadText('a');
		return same.join() === '1,1,1' && noCache === '2' && state === Histone.V_DIRTY && cleared === '4' && calls === 5;
	},
	// data requested before clearCache must not get into the new cache
	async (Histone) => {
		let calls = 0;
		Histone.setResourceLoader(() => delay(String(++calls)));
		const old = Histone.loadText('a');
		Histone.clearCache();
		return await old === '1' && await Histone.loadText('a') === '2';
	},
	// failed request is not cached
	async (Histone) => {
		let calls = 0;
		Histone.setResourceLoader(async () => {
			if (++calls === 1) throw new Error('offline');
			return 'ok';
		});
		return await fails(() => Histone(`{{loadText('a')}}`).render(), 'offline') && await Histone.loadText('a') === 'ok';
	},

	// templates
	async (Histone) => {
		let calls = 0;
		Histone.setResourceLoader(() => delay((calls++, '{{this}}!')));
		const result = await Promise.all([1, 2].map(value => Histone.require('a', value)));
		return result.join() === '1!,2!' && calls === 1;
	},
	async (Histone) => {
		Histone.setResourceLoader(() => delay('{{return getSafeUniqueId}}'));
		const [a, b] = await Promise.all([1, 2].map(() => Histone.require('a')));
		return a === b && await Histone.require('a') === a;
	},
	(Histone) => {
		Histone.setResourceLoader(() => '{{');
		return fails(() => Histone.require('a'));
	},
	// template that requires itself used to hang
	async (Histone) => {
		Histone.setResourceLoader(() => `{{this.n}}{{if this.n > 1}}{{require('tree', [n: this.n - 1])}}{{/if}}`);
		return await Histone.require('tree', { n: 3 }, Histone.R_STRING) === '321';
	},

];
