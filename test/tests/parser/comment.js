export default [
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`HEY {{*COMMENT*}} HO`).getAST()) === 
			JSON.stringify('HEY  HO');
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`HEY {{*COM{{*MENT*}} HO`).getAST()) === 
			JSON.stringify('HEY  HO');
	},
];
