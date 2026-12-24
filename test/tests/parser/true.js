export default [
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{true}}`).getAST()) === 
			JSON.stringify('true');
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{[true]}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_ARRAY, true]]);
	}
];
