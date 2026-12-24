export default [
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{global}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_GLOBAL]]);
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{[global]}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_ARRAY, [Constants.AST_GLOBAL]]]);
	}
];
