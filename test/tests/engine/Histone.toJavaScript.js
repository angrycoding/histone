export default [

	(Histone) => Histone.toJavaScript() === undefined,
	(Histone) => Histone.toJavaScript(undefined) === undefined,
	(Histone) => Histone.toJavaScript(null) === null,
	(Histone) => Histone.toJavaScript(true) === true,
	(Histone) => Histone.toJavaScript(false) === false,
	(Histone) => Histone.toJavaScript(NaN) === undefined,
	(Histone) => Histone.toJavaScript(Infinity) === undefined,
	(Histone) => Histone.toJavaScript(-Infinity) === undefined,
	(Histone) => Histone.toJavaScript(0) === 0,
	(Histone) => Histone.toJavaScript(-10) === -10,
	(Histone) => Histone.toJavaScript(10) === 10,
	(Histone) => Histone.toJavaScript(Number.MAX_SAFE_INTEGER) === Number.MAX_SAFE_INTEGER,
	(Histone) => Histone.toJavaScript(Number.MAX_VALUE) === Number.MAX_VALUE,
	(Histone) => Histone.toJavaScript('string') === 'string',
	(Histone) => Histone.toJavaScript(/regexp/) instanceof RegExp,
	(Histone) => Histone.toJavaScript(new RegExp) instanceof RegExp,
	(Histone) => Histone.toJavaScript(/regexp/i) instanceof RegExp,
	(Histone) => Histone.toJavaScript(/regexp/m) instanceof RegExp,
	(Histone) => Histone.toJavaScript(/regexp/g) instanceof RegExp,
	(Histone) => { var regexp = /regexp/; return Histone.toJavaScript(regexp) === regexp; },
	(Histone) => { var regexp = new RegExp; return Histone.toJavaScript(regexp) === regexp; },
	(Histone) => Histone.toJavaScript([]) instanceof Array,
	(Histone) => Histone.toJavaScript([]).length === 0,
	(Histone) => Histone.toJavaScript([false]) instanceof Array,
	(Histone) => Histone.toJavaScript([false]).length === 1,
	(Histone) => Histone.toJavaScript([false])[0] === false,
	(Histone) => Histone.toJavaScript([1, 2, 3]) instanceof Array,
	(Histone) => Histone.toJavaScript([1, 2, 3]).length === 3,
	(Histone) => { var array = [1, 2, 3]; return Histone.toJavaScript(array) !== array; },
	(Histone) => Histone.toJavaScript({}) instanceof Object,
	(Histone) => Object.keys(Histone.toJavaScript({})).length === 0,
	(Histone) => Histone.toJavaScript({ false: false }) instanceof Object,
	(Histone) => Object.keys(Histone.toJavaScript({ false: false })).length === 1,
	(Histone) => Histone.toJavaScript({ false: false }).false === false,
	(Histone) => Histone.toJavaScript({ x: 1, y: 2, z: 3 }) instanceof Object,
	(Histone) => Object.keys(Histone.toJavaScript({ x: 1, y: 2, z: 3 })).length === 3,
	(Histone) => Histone.toJavaScript({ x: 1, y: 2, z: 3 }).x === 1,
	(Histone) => Histone.toJavaScript({ x: 1, y: 2, z: 3 }).y === 2,
	(Histone) => Histone.toJavaScript({ x: 1, y: 2, z: 3 }).z === 3,
	(Histone) => Histone.toJavaScript(new Date) instanceof Date,
	(Histone) => { var date = new Date; return Histone.toJavaScript(date) !== date; },
	(Histone) => Histone.toJavaScript(0, 1, 2) === 0,
	(Histone) => Histone.toJavaScript(1, 2, 3) === 1,
	(Histone) => {
		Histone.register(Histone.Boolean.prototype, Histone.M_TOJS, 10);
		return Histone.toJavaScript(true) === 10;
	},
	(Histone) => {
		Histone.register(Histone.Boolean.prototype, Histone.M_TOJS, (self) => {
			return self === false;
		});
		return Histone.toJavaScript(false);
	},
	(Histone) => {
		Histone.register(Histone.String.prototype, Histone.M_TOJS, (self, args) => {
			return args instanceof Array && args.length === 0;
		});
		return Histone.toJavaScript('string', 1, 2, 3);
	},
	(Histone) => {
		Histone.register(Histone.String.prototype, Histone.M_TOJS, (self, args, scope) => {
			return args.length === 0 && scope === undefined;
		});
		return Histone.toJavaScript('string', 1, 2, 3);
	},
	(Histone) => {
		Histone.register(Histone.String.prototype, Histone.M_TOJS, () => {
			return 'MY_STRING';
		});
		return Histone.toJavaScript('string') === 'MY_STRING';
	},
	(Histone) => {
		Histone.register(Histone.String.prototype, Histone.M_TOJS, () => { return true; });
		return Histone.toJavaScript('string');
	},
	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		return Histone.toJavaScript(new Class) instanceof Class;
	},
	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		var instance = new Class;
		return Histone.toJavaScript(instance) === instance;
	},
	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		Histone.register(Histone.Base.prototype, Histone.M_TOJS, () => { return true; });
		return Histone.toJavaScript(new Class);
	},
	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, Histone.M_TOJS, 'testValue');
		return Histone.toJavaScript(new Class) === 'testValue';
	},
	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		Histone.register(Histone.Base.prototype, Histone.M_TOJS, 'MY_STRING');
		return Histone.toJavaScript(new Class) === 'MY_STRING';
	},
	(Histone) => {
		class Class extends Histone.Array { constructor() { super(); this.set('foo', 'bar'); } }
		Class.prototype.constructor = Class;
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		return Histone.toJavaScript(new Class) instanceof Object;
	},
	(Histone) => {
		class Class extends Histone.Array { constructor() { super(); this.set('foo', 'bar'); } }
		Class.prototype.constructor = Class;
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		return Histone.toJavaScript(new Class).bar === 'foo';
	},
	(Histone) => {
		class Class extends Histone.Array { constructor() { super(); this.set('foo', 'bar'); } }
		Class.prototype.constructor = Class;
		Histone.register(Class.prototype, Histone.M_TOJS, 'testValue');
		return Histone.toJavaScript(new Class) === 'testValue';
	},
	(Histone) => {
		class Class extends Histone.Array { }
		Class.prototype.constructor = Class;
		Histone.register(Class.prototype, Histone.M_TOJS, Histone.R_SELF);
		var instance = new Class;
		return Histone.toJavaScript(instance) === instance;
	}

];
