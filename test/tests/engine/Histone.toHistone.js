export default [

	(Histone) => Histone.toHistone() === undefined,
	(Histone) => Histone.toHistone(undefined) === undefined,
	(Histone) => Histone.toHistone(null) === null,
	(Histone) => Histone.toHistone(true) === true,
	(Histone) => Histone.toHistone(false) === false,
	(Histone) => Histone.toHistone(NaN) === undefined,
	(Histone) => Histone.toHistone(Infinity) === undefined,
	(Histone) => Histone.toHistone(-Infinity) === undefined,
	(Histone) => Histone.toHistone(0) === 0,
	(Histone) => Histone.toHistone(-10) === -10,
	(Histone) => Histone.toHistone(10) === 10,
	(Histone) => Histone.toHistone(Number.MAX_SAFE_INTEGER) === Number.MAX_SAFE_INTEGER,
	(Histone) => Histone.toHistone(Number.MAX_VALUE) === Number.MAX_VALUE,
	(Histone) => Histone.toHistone('string') === 'string',
	(Histone) => Histone.toHistone(/regexp/) instanceof RegExp,
	(Histone) => Histone.toHistone(new RegExp) instanceof RegExp,
	(Histone) => { var regexp = /regexp/; return Histone.toHistone(regexp) === regexp; },
	(Histone) => { var regexp = new RegExp; return Histone.toHistone(regexp) === regexp; },
	(Histone) => Histone.toHistone([]) instanceof Histone.Array,
	(Histone) => { var array = [1, 2, 3]; return Histone.toHistone(array) !== array; },
	(Histone) => { var array = new Histone.Array; return Histone.toHistone(array) === array; },
	(Histone) => Histone.toHistone({}) instanceof Histone.Array,
	(Histone) => { var object = {foo: 'bar'}; return Histone.toHistone(object) !== object; },
	(Histone) => Histone.toHistone(new Date) instanceof Histone.Date,
	(Histone) => { var date = new Date; return Histone.toHistone(date) !== date; },
	(Histone) => { var date = new Histone.Date; return Histone.toHistone(date) === date; },
	(Histone) => Histone.toHistone(0, 1, 2) === 0,
	(Histone) => Histone.toHistone(1, 2, 3) === 1,
	(Histone) => Histone.toHistone(()=> {}) instanceof Histone.Array,
	(Histone) => Histone.toHistone(new class { }) instanceof Histone.Array,
	(Histone) => {
		class Class { }
		Histone.register(Class.prototype, 'foo');
		var instance = new Class;
		return Histone.toHistone(instance) === instance;
	},
	(Histone) => {
		class Class { }
		return Histone.toHistone(new Class) instanceof Histone.Array;
	}

];
