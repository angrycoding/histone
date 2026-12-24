export default [
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{false}}`).getAST()) === 
			JSON.stringify('false');
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{[false]}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_ARRAY, false]]);
	}
];
