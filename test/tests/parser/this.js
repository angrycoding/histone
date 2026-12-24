export default [
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{this}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_THIS]]);
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{[this]}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_ARRAY, [Constants.AST_THIS]]]);
	}
];
