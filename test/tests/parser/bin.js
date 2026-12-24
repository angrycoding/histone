export default [
	(Histone, path, Constants) => {
		try { Histone(`{{0b1012}}`) }
		catch (e) { return true; }
		return false;
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{0b1010}}`).getAST()) === 
			JSON.stringify('10');
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{[0b1010]}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_ARRAY, 10]]);
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{0B1010}}`).getAST()) === 
			JSON.stringify('10');
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{[0B1010]}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_ARRAY, 10]]);
	}
];
