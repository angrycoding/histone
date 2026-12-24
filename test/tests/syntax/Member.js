export default [

	(Histone) => Histone(`{{return range(1, 4)->join('.') = '1.2.3.4'}}`).render(),

	(Histone) => Histone(`{{return [foo: 'bar']['foo'] = 'bar'}}`).render(),
	(Histone) => {
		try { Histone(`{{[1, 2, 3][0}}`).render() }
		catch (e) { return true; }
	},

	(Histone) => Histone(`{{return [foo: 'bar'].foo = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].undefined->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [undefined: 'bar'].undefined = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].null->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [null: 'bar'].null = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].true->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [true: 'bar'].true = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].false->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [false: 'bar'].false = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].elseif->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [elseif: 'bar'].elseif = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].if->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [if: 'bar'].if = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].in->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [in: 'bar'].in = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].as->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [as: 'bar'].as = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].for->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [for: 'bar'].for = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].var->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [var: 'bar'].var = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].else->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [else: 'bar'].else = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].macro->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [macro: 'bar'].macro = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].return->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [return: 'bar'].return = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].break->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [break: 'bar'].break = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].continue->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [continue: 'bar'].continue = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].while->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [while: 'bar'].while = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].this->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [this: 'bar'].this = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].self->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [self: 'bar'].self = 'bar'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar'].global->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [global: 'bar'].global = 'bar'}}`).render(),
	(Histone) => {
		try { Histone(`{{[1, 2, 3].}}`).render() }
		catch (e) { return true; }
	},
	(Histone) => {
		try { Histone(`{{[1, 2, 3].0b01}}`).render() }
		catch (e) { return true; }
	},
	(Histone) => {
		try { Histone(`{{[1, 2, 3].0x32}}`).render() }
		catch (e) { return true; }
	},
	(Histone) => {
		try { Histone(`{{[1, 2, 3].8}}`).render() }
		catch (e) { return true; }
	},
	(Histone) => {
		try { Histone(`{{[1, 2, 3].8e3}}`).render() }
		catch (e) { return true; }
	},
	(Histone) => {
		try { Histone(`{{[1, 2, 3].8.32}}`).render() }
		catch (e) { return true; }
	},



	(Histone) => Histone(`{{return [1, 2]->join('.') = '1.2'}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->undefined->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->null->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->true->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->false->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->elseif->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->if->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->in->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->as->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->for->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->var->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->else->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->macro->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->return->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->break->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->continue->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->while->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->this->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->self->isUndefined}}`).render(),
	(Histone) => Histone(`{{return [foo: 'bar']->global->isUndefined}}`).render(),
	(Histone) => {
		try { Histone(`{{[1, 2, 3]->}}`).render() }
		catch (e) { return true; }
	},
	(Histone) => {
		try { Histone(`{{[1, 2, 3]->0b01}}`).render() }
		catch (e) { return true; }
	},
	(Histone) => {
		try { Histone(`{{[1, 2, 3]->0x32}}`).render() }
		catch (e) { return true; }
	},
	(Histone) => {
		try { Histone(`{{[1, 2, 3]->8}}`).render() }
		catch (e) { return true; }
	},
	(Histone) => {
		try { Histone(`{{[1, 2, 3]->8e3}}`).render() }
		catch (e) { return true; }
	},
	(Histone) => {
		try { Histone(`{{[1, 2, 3]->8.32}}`).render() }
		catch (e) { return true; }
	}

];
