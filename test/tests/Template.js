export default [

	(Histone) => typeof Histone().render === 'function',
	(Histone) => typeof Histone().getBaseURI === 'function',
	(Histone) => typeof Histone().getAST === 'function',
	(Histone) => Histone(null, '/BASE_URI').getBaseURI() === '/BASE_URI',
	(Histone) => Histone().render.length === 0,
	(Histone) => Histone('{{2 * 2}}').render() instanceof Promise,
	async (Histone) => {
		const { value, state } = await Histone('{{2 * 2}}').renderWithState();
		return value === '4' && state === Histone.V_CLEAN;
	},
	async (Histone) => {
		const result = await Histone('{{2 * 2}}').render();
		return result === '4';
	},

	(Histone) => {
		try {
			Histone('{{return [1, 2, 3, foo: 123]}}');
		} catch (exception) {
			return true;
		}
		return false;
	},

	(Histone) => {
		try {
			Histone('{{return [foo: 123, 1, 2, 3]}}');
		} catch (exception) {
			return true;
		}
		return false;
	},

	(Histone) => {
		try {
			Histone('{{return [0x32: 123]}}');
		} catch (exception) {
			return true;
		}
		return false;
	},

	(Histone) => {
		try {
			Histone('{{return [0.32: 123]}}');
		} catch (exception) {
			return true;
		}
		return false;
	},

	(Histone) => {
		try {
			Histone('{{return [0b01: 123]}}');
		} catch (exception) {
			return true;
		}
		return false;
	},

	(Histone) => {
		try {
			Histone('{{return [10: 123]}}');
		} catch (exception) {
			return false;
		}
		return true;
	},

	(Histone) => {
		try {
			Histone('{{return ["10": 123]}}');
		} catch (exception) {
			return false;
		}
		return true;
	},

	(Histone) => {
		try {
			Histone('{{return ["foo": "bar"]}}');
		} catch (exception) {
			return false;
		}
		return true;
	},

	async (Histone) => {
		const result = await Histone('{{return [1, 2, 3]}}').render();
		return result instanceof Histone.Array;
	},
	async (Histone) => {
		const result = await Histone('{{return [1, 2, 3]}}').render(Histone.R_HISTONE);
		return result instanceof Histone.Array;
	},
	async (Histone) => {
		const result = await Histone('{{return [1, 2, 3]}}').render(Histone.R_HISTONE);
		return result instanceof Histone.Array;
	},
	async (Histone) => {
		const result = await Histone('{{return [1, 2, 3]}}').render(Histone.R_JS);
		return result instanceof Array;
	},
	async (Histone) => {
		const result = await Histone('{{return [1, 2, 3]}}').render(Histone.R_JS);
		return result instanceof Array;
	},
	async (Histone) => {
		const result = await Histone('{{return [1, 2, 3]}}').render(Histone.R_STRING);
		return result === '1 2 3';
	},
	async (Histone) => {
		const result = await Histone('{{return [1, 2, 3]}}').render(Histone.R_STRING);
		return result === '1 2 3';
	},
	async (Histone) => {
		const result = await Histone('{{this}}').render();
		return result === '';
	},
	async (Histone) => {
		const result = await Histone('{{this}}').render(null);
		return result === 'null';
	},
	async (Histone) => {
		const result = await Histone('{{this}}').render(true);
		return result === 'true';
	},
	async (Histone) => {
		const result = await Histone('{{this}}').render([1, 2, 3]);
		return result === '1 2 3';
	},
	async (Histone) => {
		const result = await Histone('{{this}}').render({x: 1, y: 2, z: 3});
		return result === '1 2 3';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_STRING);
		return result === '';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_STRING, null);
		return result === 'null';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_STRING, true);
		return result === 'true';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_STRING, [1, 2, 3]);
		return result === '1 2 3';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_STRING, {x: 1, y: 2, z: 3});
		return result === '1 2 3';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_STRING);
		return result === '';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_STRING, null);
		return result === 'null';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_STRING, true);
		return result === 'true';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_STRING, [1, 2, 3]);
		return result === '1 2 3';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_STRING, {x: 1, y: 2, z: 3});
		return result === '1 2 3';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(null, Histone.R_STRING);
		return result === 'null';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(true, Histone.R_STRING);
		return result === 'true';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render([1, 2, 3], Histone.R_STRING);
		return result === '1 2 3';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render({x: 1, y: 2, z: 3}, Histone.R_STRING);
		return result === '1 2 3';
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render([1, 2, 3], Histone.R_STRING);
		return result === Histone.toString([1, 2, 3]);
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render({"foo": "bar"}, Histone.R_STRING);
		return result === Histone.toString({foo: 'bar'});
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_HISTONE);
		return result === undefined;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_HISTONE, null);
		return result === null;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_HISTONE, true);
		return result === true;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_HISTONE, [1, 2, 3]);
		return result instanceof Histone.Array;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_HISTONE, {x: 1, y: 2, z: 3});
		return result instanceof Histone.Array;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_HISTONE);
		return result === undefined;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_HISTONE, null);
		return result === null;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_HISTONE, true);
		return result === true;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_HISTONE, [1, 2, 3]);
		return result instanceof Histone.Array;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_HISTONE, {x: 1, y: 2, z: 3});
		return result instanceof Histone.Array;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(null, Histone.R_HISTONE);
		return result === null;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(true, Histone.R_HISTONE);
		return result === true;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render([1, 2, 3], Histone.R_HISTONE);
		return result instanceof Histone.Array;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render({x: 1, y: 2, z: 3}, Histone.R_HISTONE);
		return result instanceof Histone.Array;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(new Date, Histone.R_HISTONE);
		return result instanceof Histone.Date;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_JS);
		return result === undefined;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_JS, null);
		return result === null;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_JS, true);
		return result === true;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_JS, [1, 2, 3]);
		return result instanceof Array;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_JS, {x: 1, y: 2, z: 3});
		return result instanceof Object && result.x === 1;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_JS);
		return result === undefined;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_JS, null);
		return result === null;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_JS, true);
		return result === true;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_JS, [1, 2, 3]);
		return result instanceof Array;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(Histone.R_JS, {x: 1, y: 2, z: 3});
		return result instanceof Object && result.y === 2;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(null, Histone.R_JS);
		return result === null;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(true, Histone.R_JS);
		return result === true;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render([1, 2, 3], Histone.R_JS);
		return result instanceof Array;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render({x: 1, y: 2, z: 3}, Histone.R_JS);
		return result instanceof Object && result.z === 3;
	},
	async (Histone) => {
		const result = await Histone('{{return this}}').render(new Date, Histone.R_JS);
		return result instanceof Date;
	},
	async (Histone) => (await Histone('{{return [foo: "bar"]}}').render()) instanceof Histone.Array,
	async (Histone) => (await Histone('{{return [foo: "bar"]}}').render(Histone.R_HISTONE)) instanceof Histone.Array,
	async (Histone) => (await Histone('{{return [foo: "bar"]}}').render(Histone.R_JS)) instanceof Object,
	async (Histone) => (await Histone('{{return [foo: "bar"]}}').render(Histone.R_JS)).foo === 'bar',
	async (Histone) => (await Histone('{{return [foo: "bar"]}}').render(Histone.R_STRING)) === 'bar'

];
