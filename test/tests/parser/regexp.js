export default [
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{/foo/}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_REGEXP, 'foo']]);
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{/foo/i}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_REGEXP, 'foo', 'i']]);
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{/foo/m}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_REGEXP, 'foo', 'm']]);
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{/foo/g}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_REGEXP, 'foo', 'g']]);
	},
	(Histone, path, Constants) => {
		try { Histone(`{{/foo/f}}`) }
		catch (exception) { return true; }
		return false;
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{/foo/img}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_REGEXP, 'foo', 'gim']]);
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{/foo/gim}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_REGEXP, 'foo', 'gim']]);
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{/foo/mig}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_REGEXP, 'foo', 'gim']]);
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{/foo/mi}}`).getAST()) === 
			JSON.stringify([Constants.AST_NODELIST, [Constants.AST_REGEXP, 'foo', 'im']]);
	}
];
