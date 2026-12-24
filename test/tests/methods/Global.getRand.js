export default [
	'{{return getRand->isNumber}}',
	'{{return getRand != getRand}}',
	'{{return range(100)->map(=> getRand(UNDEFINED, 0))->every(i => i = 0)}}',
	'{{return range(100)->map(=> getRand(0, 0))->every(i => i = 0)}}',
	'{{return range(100)->map(=> getRand(1, 1))->every(i => i = 1)}}',
	'{{return range(100)->map(=> getRand(100, 100))->every(i => i = 100)}}',
	'{{return range(100)->map(=> getRand(0, 1))->every(i => i = 0 || i = 1)}}',
	'{{return range(100)->map(=> getRand(1, 0))->every(i => i = 0 || i = 1)}}',

	async (Histone) => {
		const { value: result, state } = await Histone('{{getRand(100, 100)}}').renderWithState();
		return result === '100' && state === Histone.V_DIRTY;
	},


	async (Histone) => {
		const { value: result, state } = await Histone('{{return range(10)->map(=> getRand)}}').renderWithState(Histone.R_JS);
		if (!(result instanceof Array)) return false;
		if (result.length !== 10) return false;
		if (state !== Histone.V_DIRTY) return false;
		for (var c = 0; c < result.length; c++) {
			if (result.indexOf(result[c], c + 1) !== -1) {
				return false;
			}
		}
		return true;
	},


	'{{return getSafeRand->isNumber}}',
	'{{return getSafeRand != getSafeRand}}',
	'{{return range(100)->map(=> getSafeRand(UNDEFINED, 0))->every(i => i = 0)}}',
	'{{return range(100)->map(=> getSafeRand(0, 0))->every(i => i = 0)}}',
	'{{return range(100)->map(=> getSafeRand(1, 1))->every(i => i = 1)}}',
	'{{return range(100)->map(=> getSafeRand(300, 300))->every(i => i = 300)}}',
	'{{return range(100)->map(=> getSafeRand(0, 1))->every(i => i = 0 || i = 1)}}',
	'{{return range(100)->map(=> getSafeRand(1, 0))->every(i => i = 0 || i = 1)}}',
	async (Histone) => {
		const { value: result, state } = await Histone('{{getSafeRand(299, 300)}}').renderWithState();
		return (result === '299' || result === '300') && state === Histone.V_CLEAN;
	},

	async (Histone) => {
		const { value: result, state } = await Histone('{{return range(30)->map(=> getSafeRand)}}').renderWithState(Histone.R_JS);
		if (!(result instanceof Array)) return false;
		if (result.length !== 30) return false;
		if (state !== Histone.V_CLEAN) return false;
		for (var c = 0; c < result.length; c++) {
			if (result.indexOf(result[c], c + 1) !== -1) {
				return false;
			}
		}
		return true;
	},

];
