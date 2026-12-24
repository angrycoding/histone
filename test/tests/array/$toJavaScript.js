export default [
	async (Histone) => {
		const result = await Histone('{{return []}}').render(Histone.R_JS);
		return result instanceof Array && result.length === 0;
	},
	async (Histone) => {
		const result = await Histone('{{return [1, 2, 3]}}').render(Histone.R_JS);
		return result instanceof Array && result.length === 3;
	},
	async (Histone) => {
		const result = await Histone('{{return [x:1, y:2, z:3]}}').render(Histone.R_JS);
		return result instanceof Object &&
			Object.keys(result).length === 3 &&
			Object.values(result).length === 3 &&
			JSON.stringify(result).startsWith('{') &&
			JSON.stringify(result).endsWith('}');
	},
	async (Histone) => {
		const result = await Histone('{{return [1:1, 2:2, 3:3]}}').render(Histone.R_JS);
		return result instanceof Object &&
			Object.keys(result).length === 3 &&
			Object.values(result).length === 3 &&
			JSON.stringify(result).startsWith('{') &&
			JSON.stringify(result).endsWith('}');
	},
	async (Histone) => {
		const result = await Histone('{{return [0:1, 2:2, 3:3]}}').render(Histone.R_JS);
		return result instanceof Object &&
			Object.keys(result).length === 3 &&
			Object.values(result).length === 3 &&
			JSON.stringify(result).startsWith('{') &&
			JSON.stringify(result).endsWith('}');
	},
	async (Histone) => {
		const result = await Histone('{{return [0:1, 1:2, 3:3]}}').render(Histone.R_JS);
		return result instanceof Object &&
			Object.keys(result).length === 3 &&
			Object.values(result).length === 3 &&
			JSON.stringify(result).startsWith('{') &&
			JSON.stringify(result).endsWith('}');
	},
	async (Histone) => {
		const result = await Histone('{{return [0:1, 1:2, 2:3]}}').render(Histone.R_JS);
		return result instanceof Array &&
			result.length === 3 &&
			JSON.stringify(result).startsWith('[') &&
			JSON.stringify(result).endsWith(']');
	},
];
