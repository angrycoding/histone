export default [
	`{{return []->isRegExp->toString = "false"}}`,
	`{{return undefined->isRegExp->toString = "false"}}`,
	`{{return null->isRegExp->toString = "false"}}`,
	`{{return "null"->isRegExp->toString = "false"}}`,
	`{{return true->isRegExp->toString = "false"}}`,
	`{{return false->isRegExp->toString = "false"}}`,
	`{{return 10->isRegExp->toString = "false"}}`,
	`{{return [1, 2, 3]->isRegExp->toString = "false"}}`,
	`{{return (=>10)->isRegExp->toString = "false"}}`,
	`{{return getDate->isRegExp->toString = "false"}}`,
	`{{return /re/->isRegExp->toString = "true"}}`,
	`{{return (!!/re/)->isBoolean->toString = "true"}}`,
	`{{return (!!/re/)->toString = "true"}}`,
	`{{return /regexp/gim->toString = "/regexp/gim"}}`,
	`{{return /regexp/gim->toJSON = '"/regexp/gim"'}}`,
	`{{return /^[a-z]+$/g->test('foobar')->toString = "true"}}`,
	`{{return /^[a-z]+$/g->test('0foobar')->toString = "false"}}`,
	`{{return /^[a-z]+$/g->test('foobar0')->toString = "false"}}`,
	`{{return /^[a-z]+$/g->test('fooBar')->toString = "false"}}`,
	`{{return /^[a-z]+$/gi->test('fooBar')->toString = "true"}}`,
	`{{return /^football/->test('rugby\nfootball')->toString = "false"}}`,
	`{{return /^football/m->test('rugby\nfootball')->toString = "true"}}`,
	`{{return /foo/->test('Football')->toString = "false"}}`,
	`{{return /foo/i->test('Football')->toString = "true"}}`,

	async (Histone) => {
		const { value: result, state } = await Histone('{{return /regexp/i}}').renderWithState(Histone.R_JS);
		return result instanceof RegExp && state === Histone.V_CLEAN && result.ignoreCase;
	},

	async (Histone) => {
		const { value: result, state } = await Histone('{{return /regexp/m}}').renderWithState(Histone.R_JS);
		return result instanceof RegExp && state === Histone.V_CLEAN && result.multiline;
	},

	async (Histone) => {
		const { value: result, state } = await Histone('{{return /regexp/g}}').renderWithState(Histone.R_JS);
		return result instanceof RegExp && state === Histone.V_CLEAN && result.global;
	},

	async (Histone) => {
		const { value: result, state } = await Histone('{{return /regexp/}}').renderWithState(Histone.R_JS);
		return result instanceof RegExp && state === Histone.V_CLEAN;
	},

	(Histone) => {
		try { Histone('{{return /regexp/f}}'); }
		catch (exception) { return true; }
		return false;
	}

];
