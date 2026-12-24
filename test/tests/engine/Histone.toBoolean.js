export default [

	(Histone) => Histone.toBoolean() === false,
	(Histone) => Histone.toBoolean(undefined) === false,
	(Histone) => Histone.toBoolean(null) === false,
	(Histone) => Histone.toBoolean(true) === true,
	(Histone) => Histone.toBoolean(false) === false,
	(Histone) => Histone.toBoolean(NaN) === false,
	(Histone) => Histone.toBoolean(Infinity) === false,
	(Histone) => Histone.toBoolean(-Infinity) === false,
	(Histone) => Histone.toBoolean(0) === false,
	(Histone) => Histone.toBoolean(-10) === true,
	(Histone) => Histone.toBoolean(10) === true,
	(Histone) => Histone.toBoolean('string') === true,
	(Histone) => Histone.toBoolean('') === false,
	(Histone) => Histone.toBoolean(' ') === true,
	(Histone) => Histone.toBoolean(/regexp/) === true,
	(Histone) => Histone.toBoolean(new RegExp) === true,
	(Histone) => Histone.toBoolean([]) === true,
	(Histone) => Histone.toBoolean([false]) === true,
	(Histone) => Histone.toBoolean([1, 2, 3]) === true,
	(Histone) => Histone.toBoolean({}) === true,
	(Histone) => Histone.toBoolean({ false: false }) === true,
	(Histone) => Histone.toBoolean({ x: 1, y: 2, z: 3 }) === true,
	(Histone) => Histone.toBoolean(new Date) === true,
	(Histone) => Histone.toBoolean(0, 1, 2) === false,
	(Histone) => Histone.toBoolean(1, 2, 3) === true,

	(Histone) => {
		Histone.register(Histone.String.prototype, 'toBoolean', 10);
		return Histone.toBoolean('string') === 10;
	},

	(Histone) => {
		Histone.register(Histone.String.prototype, 'toBoolean', (self) => {
			return self === 'string';
		});
		return Histone.toBoolean('string');
	},

	(Histone) => {
		Histone.register(Histone.String.prototype, 'toBoolean', (self, args) => {
			return args instanceof Array && args.length === 0;
		});
		return Histone.toBoolean('string', 1, 2, 3);
	},

	(Histone) => {
		Histone.register(Histone.String.prototype, 'toBoolean', (self, args, scope) => {
			return args.length === 0 && scope === undefined;
		});
		return Histone.toBoolean('string', 1, 2, 3);
	},

	(Histone) => {
		Histone.register(Histone.String.prototype, 'toBoolean', () => {
			return 'MY_BOOLEAN';
		});
		return Histone.toBoolean('string') === 'MY_BOOLEAN';
	},

	(Histone) => {
		Histone.register(Histone.String.prototype, 'toBoolean', () => { return true; });
		return Histone.toBoolean('string');
	},

	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		return Histone.toBoolean(new Class) === false;
	},

	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		Histone.register(Histone.Base.prototype, 'toBoolean', () => { return true; });
		return Histone.toBoolean(new Class);
	},

	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'toBoolean', 'testValue');
		return Histone.toBoolean(new Class) === 'testValue';
	},

	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		Histone.register(Histone.Base.prototype, 'toBoolean', 'MY_BOOLEAN');
		return Histone.toBoolean(new Class) === 'MY_BOOLEAN';
	},

	(Histone) => {
		class Class extends Histone.Array { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		return Histone.toBoolean(new Class) === true;
	},

	(Histone) => {
		class Class extends Histone.Array { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		Histone.register(Histone.Array.prototype, 'toBoolean', () => { return true; });
		return Histone.toBoolean(new Class);
	}

];
