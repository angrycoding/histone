export default [
	`{{return []->toString = ""}}`,
	`{{return [1, 2, 3]->toString = "1 2 3"}}`,
	`{{return [foo:1, bar:2, baz:3]->toString = "1 2 3"}}`,
	`{{return [foo:"a", bar:"bbbb", baz:"cccc"]->toString = "a bbbb cccc"}}`,
	async (Histone) => {
		const result = await Histone('{{[foo:1, bar:2, baz:3]}}').render();
		return result === '1 2 3';
	},
	async (Histone) => {
		const result = await Histone('{{[foo:"a", bar:"bbbb", baz:"cccc"]}}').render();
		return result === 'a bbbb cccc';
	},
];
