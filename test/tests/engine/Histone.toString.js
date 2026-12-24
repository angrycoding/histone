export default [

	(Histone) => Histone.toString() === '',
	(Histone) => Histone.toString(undefined) === '',
	(Histone) => Histone.toString(null) === 'null',
	(Histone) => Histone.toString(true) === 'true',
	(Histone) => Histone.toString(false) === 'false',
	(Histone) => Histone.toString(NaN) === '',
	(Histone) => Histone.toString(Infinity) === '',
	(Histone) => Histone.toString(-Infinity) === '',
	(Histone) => Histone.toString(0) === '0',
	(Histone) => Histone.toString(-10) === '-10',
	(Histone) => Histone.toString(10) === '10',
	(Histone) => Histone.toString(Number.MAX_SAFE_INTEGER) === '9007199254740991',
	(Histone) => Histone.toString(Number.MAX_VALUE) === '179769313486231570000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
	(Histone) => Histone.toString(1e20) === '100000000000000000000',
	(Histone) => Histone.toString(100000000000000000000) === '100000000000000000000',
	(Histone) => Histone.toString(1e21) === '1000000000000000000000',
	(Histone) => Histone.toString(1000000000000000000000) === '1000000000000000000000',
	(Histone) => Histone.toString(1e-6) === '0.000001',
	(Histone) => Histone.toString(0.000001) === '0.000001',
	(Histone) => Histone.toString(1e-7) === '0.0000001',
	(Histone) => Histone.toString(0.0000001) === '0.0000001',
	(Histone) => Histone.toString(1e-17) === '0.00000000000000001',
	(Histone) => Histone.toString(0.00000000000000001) === '0.00000000000000001',
	(Histone) => Histone.toString('string') === 'string',
	(Histone) => Histone.toString(/regexp/) === '/regexp/',
	(Histone) => Histone.toString(new RegExp) === '/(?:)/',
	(Histone) => Histone.toString(/regexp/i) === '/regexp/i',
	(Histone) => Histone.toString(/regexp/m) === '/regexp/m',
	(Histone) => Histone.toString(/regexp/g) === '/regexp/g',
	(Histone) => Histone.toString([]) === '',
	(Histone) => Histone.toString([false]) === 'false',
	(Histone) => Histone.toString([1, 2, 3]) === '1 2 3',
	(Histone) => Histone.toString({}) === '',
	(Histone) => Histone.toString({ false: false }) === 'false',
	(Histone) => Histone.toString({ x: 1, y: 2, z: 3 }) === '1 2 3',
	(Histone) => Histone.toString(new Date) !== '',
	(Histone) => Histone.toString(0, 1, 2) === '0',
	(Histone) => Histone.toString(1, 2, 3) === '1',
	(Histone) => {
		Histone.register(Histone.Boolean.prototype, 'toString', 10);
		return Histone.toString(true) === 10;
	},
	(Histone) => {
		Histone.register(Histone.Boolean.prototype, 'toString', (self) => {
			return self === false;
		});
		return Histone.toString(false);
	},
	(Histone) => {
		Histone.register(Histone.String.prototype, 'toString', (self, args) => {
			return args instanceof Array && args.length === 0;
		});
		return Histone.toString('string', 1, 2, 3);
	},
	(Histone) => {
		Histone.register(Histone.String.prototype, 'toString', (self, args, scope) => {
			return args.length === 0 && scope === undefined;
		});
		return Histone.toString('string', 1, 2, 3);
	},
	(Histone) => {
		Histone.register(Histone.String.prototype, 'toString', () => {
			return 'MY_STRING';
		});
		return Histone.toString('string') === 'MY_STRING';
	},
	(Histone) => {
		Histone.register(Histone.String.prototype, 'toString', () => { return true; });
		return Histone.toString('string');
	},
	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		return Histone.toString(new Class) === '';
	},
	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		Histone.register(Histone.Base.prototype, 'toString', () => { return true; });
		return Histone.toString(new Class);
	},
	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'toString', 'testValue');
		return Histone.toString(new Class) === 'testValue';
	},
	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		Histone.register(Histone.Base.prototype, 'toString', 'MY_STRING');
		return Histone.toString(new Class) === 'MY_STRING';
	},
	(Histone) => {
		class Class extends Histone.Array { constructor() { super(); this.set('foo', 'bar'); } }
		Class.prototype.constructor = Class;
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		return Histone.toString(new Class) === 'foo';
	},
	(Histone) => {
		class Class extends Histone.Array { constructor() { super(); this.set('foo', 'bar'); } }
		Class.prototype.constructor = Class;
		Histone.register(Class.prototype, 'testMethod', 'testValue');
		Histone.register(Histone.Array.prototype, 'toString', () => { return true; });
		return Histone.toString(new Class);
	}

];
