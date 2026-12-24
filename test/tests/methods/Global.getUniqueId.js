export default [
	'{{return getUniqueId->isString}}',
	'{{return getUniqueId->length = 36}}',
	'{{return getUniqueId != getUniqueId}}',
	async (Histone) => {
		const { value: result, state } = await Histone('{{return range(10)->map(=> getUniqueId)}}').renderWithState(Histone.R_JS);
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
	'{{return getSafeUniqueId->isString}}',
	'{{return getSafeUniqueId->length = 36}}',
	'{{return getSafeUniqueId != getSafeUniqueId}}',
	async (Histone) => {
		const { value: result, state } = await Histone('{{return range(10)->map(=> getSafeUniqueId)}}').renderWithState(Histone.R_JS);
		if (!(result instanceof Array)) return false;
		if (result.length !== 10) return false;
		if (state !== Histone.V_CLEAN) return false;
		for (var c = 0; c < result.length; c++) {
			if (result.indexOf(result[c], c + 1) !== -1) {
				return false;
			}
		}
		return true;
	},
];
