export default [
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{null}}`).getAST()) === 
			JSON.stringify('null');
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{[null]}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_ARRAY, null]]);
	}
];
