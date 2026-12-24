export default [
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{%HELLO%}}`).getAST()) === 
			JSON.stringify('HELLO');
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{%HE{{%LLO%}}`).getAST()) === 
			JSON.stringify('HE{{%LLO');
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{%HE{{%L{{%LO%}}`).getAST()) === 
			JSON.stringify('HE{{%L{{%LO');
	},
	(Histone, path, Constants) => {
		return JSON.stringify(Histone(`{{% {{return "HELLO"}} %}}`).getAST()) === 
			JSON.stringify(' {{return "HELLO"}} ');
	},
];
