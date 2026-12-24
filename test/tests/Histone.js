export default [

	(Histone) => typeof Histone === 'function',
	(Histone) => Histone.length === 2,
	(Histone) => typeof Histone.version === 'string',
	(Histone) => typeof Histone.R_JS === 'object',
	(Histone) => typeof Histone.R_HISTONE === 'object',
	(Histone) => typeof Histone.R_STRING === 'object',
	(Histone) => typeof Histone.R_SELF === 'object',
	(Histone) => typeof Histone.M_GET === 'string',
	(Histone) => typeof Histone.M_CALL === 'string',
	(Histone) => typeof Histone.M_TOJS === 'string',
	(Histone) => typeof Histone.V_CLEAN === 'number',
	(Histone) => typeof Histone.V_DIRTY === 'number',
	(Histone) => typeof Histone.register === 'function',
	(Histone) => typeof Histone.unregister === 'function',
	(Histone) => typeof Histone.invoke === 'function',
	(Histone) => typeof Histone.setLanguage === 'function',
	(Histone) => typeof Histone.setCache === 'function',
	(Histone) => typeof Histone.clearCache === 'function',
	(Histone) => typeof Histone.loadText === 'function',
	(Histone) => typeof Histone.loadJSON === 'function',
	(Histone) => typeof Histone.require === 'function',
	(Histone) => typeof Histone.setResourceLoader === 'function',
	(Histone) => typeof Histone.Base === 'function',
	(Histone) => typeof Histone.Undefined === 'function',
	(Histone) => typeof Histone.Null === 'function',
	(Histone) => typeof Histone.Boolean === 'function',
	(Histone) => typeof Histone.Number === 'function',
	(Histone) => typeof Histone.String === 'function',
	(Histone) => typeof Histone.RegExp === 'function',
	(Histone) => typeof Histone.Macro === 'function',
	(Histone) => typeof Histone.Array === 'function',
	(Histone) => typeof Histone.Date === 'function',
	(Histone) => typeof Histone.Global === 'function',

	(Histone) => Histone.Boolean === Boolean,
	(Histone) => Histone.Number === Number,
	(Histone) => Histone.String === String,
	(Histone) => Histone.RegExp === RegExp,
	(Histone) => Histone.global instanceof Histone.Global,
	(Histone) => Histone.Array.prototype.isPrototypeOf(Histone.Date.prototype),
	(Histone) => Histone.Array.prototype.isPrototypeOf(Histone.Global.prototype),

	(Histone) => typeof Histone.toNumber === 'function',
	(Histone) => Histone.toNumber.length === 2,

	(Histone) => typeof Histone.toJSON === 'function',
	(Histone) => Histone.toJSON.length === 1,

	(Histone) => typeof Histone.toHistone === 'function',
	(Histone) => Histone.toHistone.length === 1,

	(Histone) => typeof Histone.toJavaScript === 'function',
	(Histone) => Histone.toJavaScript.length === 1,

	(Histone) => typeof Histone.toString === 'function',
	(Histone) => Histone.toString.length === 1,

	(Histone) => typeof Histone.toBoolean === 'function',
	(Histone) => Histone.toBoolean.length === 1,


];
