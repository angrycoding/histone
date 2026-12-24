export default [
	`{{return []->shuffle->toJSON = "[]"}}`,
	`{{return [1]->shuffle->toJSON = "[1]"}}`,
	`{{return range(50)->shuffle->toJSON != range(50)->toJSON}}`,
	`
		{{var result = range(5)->shuffle->toJSON}}
		{{return result->startsWith('[') && result->endsWith(']')}}
	`,
	async (Histone) => {
		const { value: result, state } = await Histone('{{return [range(200), range(200)->shuffle]}}').renderWithState(Histone.R_JS);
		if (!(result instanceof Array) || result.length !== 2) return false;
		var first = result[0], second = result[1];
		if (!(first instanceof Array) || first.length !== 200) return false;
		if (!(second instanceof Array) || second.length !== 200) return false;
		if (JSON.stringify(first) === JSON.stringify(second)) return false;
		return state === Histone.V_DIRTY;
	},
];
