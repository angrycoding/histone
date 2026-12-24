export default [

	(Histone) => Histone.toJSON() === 'null',
	(Histone) => Histone.toJSON(undefined) === 'null',
	(Histone) => Histone.toJSON(null) === 'null',
	(Histone) => Histone.toJSON(true) === 'true',
	(Histone) => Histone.toJSON(false) === 'false',
	(Histone) => Histone.toJSON(NaN) === 'null',
	(Histone) => Histone.toJSON(Infinity) === 'null',
	(Histone) => Histone.toJSON(-Infinity) === 'null',
	(Histone) => Histone.toJSON(Number.MAX_SAFE_INTEGER) === '9007199254740991',
	(Histone) => Histone.toJSON(Number.MAX_VALUE) === '1.7976931348623157e+308',
	(Histone) => Histone.toJSON(0) === '0',
	(Histone) => Histone.toJSON(-10) === '-10',
	(Histone) => Histone.toJSON(10) === '10',
	(Histone) => Histone.toJSON(1e20) === '100000000000000000000',
	(Histone) => Histone.toJSON(100000000000000000000) === '100000000000000000000',
	(Histone) => Histone.toJSON(1e21) === '1e+21',
	(Histone) => Histone.toJSON(1000000000000000000000) === '1e+21',
	(Histone) => Histone.toJSON(1e-6) === '0.000001',
	(Histone) => Histone.toJSON(0.000001) === '0.000001',
	(Histone) => Histone.toJSON(1e-7) === '1e-7',
	(Histone) => Histone.toJSON(0.0000001) === '1e-7',
	(Histone) => Histone.toJSON('string') === '"string"',
	(Histone) => Histone.toJSON("str'ing") === '"str\'ing"',
	(Histone) => Histone.toJSON('str"ing') === '"str\\"ing"',
	(Histone) => Histone.toJSON('str\ning') === '"str\\ning"',
	(Histone) => Histone.toJSON(/regexp/) === '"/regexp/"',
	(Histone) => Histone.toJSON(/regexp/i) === '"/regexp/i"',
	(Histone) => Histone.toJSON(/regexp/m) === '"/regexp/m"',
	(Histone) => Histone.toJSON(/regexp/g) === '"/regexp/g"',
	(Histone) => Histone.toJSON([]) === '[]',
	(Histone) => Histone.toJSON([1, 2, 3]) === '[1,2,3]',
	(Histone) => Histone.toJSON({}) === '[]',
	(Histone) => Histone.toJSON({ x: 1, y: 2, z: 3 }) === '{"x":1,"y":2,"z":3}',
	(Histone) => Histone.toJSON(new Date(1985, 6, 25, 0, 0, 0)) === '{"day":25,"month":7,"year":1985,"hour":0,"minute":0,"second":0}',
	(Histone) => Histone.toJSON(1, 2, 3) === '1',

	(Histone) => {
		Histone.register(Histone.String.prototype, 'toJSON', 10);
		return Histone.toJSON('string') === 10;
	},

	(Histone) => {
		Histone.register(Histone.String.prototype, 'toJSON', (self) => {
			return self === 'string';
		});
		return Histone.toJSON('string');
	},

	(Histone) => {
		Histone.register(Histone.String.prototype, 'toJSON', (self, args) => {
			return args instanceof Array && args.length === 0;
		});
		return Histone.toJSON('string', 1, 2, 3);
	},

	(Histone) => {
		Histone.register(Histone.String.prototype, 'toJSON', (self, args, scope) => {
			return args.length === 0 && scope === undefined;
		});
		return Histone.toJSON('string', 1, 2, 3);
	},

	(Histone) => {
		Histone.register(Histone.String.prototype, 'toJSON', () => {
			return 'MY_JSON';
		});
		return Histone.toJSON('string') === 'MY_JSON';
	},

	(Histone) => {
		Histone.register(Histone.String.prototype, 'toJSON', () => { return true; });
		return Histone.toJSON('string');
	},

	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		return Histone.toJSON(new Class) === 'null';
	},

	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		Histone.register(Histone.Base.prototype, 'toJSON', () => { return true; });
		return Histone.toJSON(new Class);
	},

	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'toJSON', 'testValue');
		return Histone.toJSON(new Class) === 'testValue';
	},

	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		Histone.register(Histone.Base.prototype, 'toJSON', 'MY_JSON');
		return Histone.toJSON(new Class) === 'MY_JSON';
	},

	(Histone) => {
		class Class extends Histone.Array { }
		Class.prototype.constructor = Class;
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		return Histone.toJSON(new Class) === '[]';
	},

	(Histone) => {
		class Class extends Histone.Array { }
		Class.prototype.constructor = Class;
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		Histone.register(Histone.Array.prototype, 'toJSON', () => { return true; });
		return Histone.toJSON(new Class);
	}

];
