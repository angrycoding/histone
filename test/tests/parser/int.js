export default [
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{10}}`).getAST()) === 
			JSON.stringify('10');
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{[10]}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_ARRAY, 10]]);
	}
];
