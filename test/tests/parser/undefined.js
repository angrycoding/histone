export default [
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{undefined}}`).getAST()) === 
			JSON.stringify('');
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{[undefined]}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_ARRAY, [Constants.AST_UNDEFINED]]]);
	}
];
