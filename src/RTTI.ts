import Utils from './Utils';
import Constants from './Constants';
import { parseOptions, rejectCallbackHandler } from './options';
import Result from './classes/Result';
import HistoneBase from './classes/Base';
import HistoneUndefined from './classes/Undefined';
import HistoneNull from './classes/Null';
import HistoneMacro from './classes/Macro';
import HistoneArray from './classes/Array';
import HistoneGlobal from './classes/Global';
import HistoneDate from './classes/Date';

const
	RTTI_R = Constants.RTTI_R,
	RTTI_R_JS = Constants.RTTI_R_JS,
	RTTI_R_SELF = Constants.RTTI_R_SELF;

var registry = new Map();
registry.set(HistoneBase.prototype, {});
registry.set(HistoneUndefined.prototype, {});
registry.set(HistoneNull.prototype, {});
registry.set(Boolean.prototype, {});
registry.set(Number.prototype, {});
registry.set(String.prototype, {});
registry.set(RegExp.prototype, {});
registry.set(HistoneMacro.prototype, {});
registry.set(HistoneArray.prototype, {});
registry.set(HistoneDate.prototype, {});
registry.set(HistoneGlobal.prototype, {});



const isValidState = (state) => {
	return (Utils.isNumber(state) && state >= 0);
};

const getPrototypeOf = (value) => {
	switch (typeof value) {
		case 'boolean': return Boolean.prototype;
		case 'number': return (
			!isFinite(value) ?
				HistoneUndefined.prototype :
				Number.prototype
		);
		case 'string': return String.prototype;
		default: return Object.getPrototypeOf(value);
	}
};

const getType = (value) => {
	return (
		value === null ?
			HistoneNull.prototype :
			typeof value === 'undefined' ?
				HistoneUndefined.prototype :
				getPrototypeOf(value)
	);
};

const getMember = (value, member, bool?: boolean) => {

	var members, type;

	if (Utils.isArray(member)) {
		type = member[0];
		member = member[1];
	} else type = getType(value);

	if (!registry.has(type))
		type = HistoneUndefined.prototype;

	for (; ;) {
		members = registry.get(type);
		if (members.hasOwnProperty(member))
			return (bool ? true : members[member]);
		if (type === HistoneBase.prototype)
			return (bool ? false : [Constants.RTTI_V_CLEAN]);
		if (!registry.has(type = getPrototypeOf(type)))
			type = HistoneBase.prototype;
	}
};



const callHandler = (value: any, method: any, args: any[], scope?: any) => {
	const [state, member, needJSArgs] = getMember(value = toHistone(value), method);
	if (member === RTTI_R_SELF) return { state, result: value };
	if (!Utils.isFunction(member)) return { state, result: member };
	args = args.map(arg => needJSArgs ? callRaw(arg, Constants.RTTI_M_TOJS) : toHistone(arg));
	return { state, result: member(value, args, scope) };
};

// calls synchronous method (such as toString), returns result as is
const callRaw = (value: any, method: any, args: any[] = [], scope?: any) => {
	const { result } = callHandler(value, method, args, scope);
	if (Utils.isPromise(result)) {
		// the error below is more important than the result
		result.then(null, () => { });
		throw new TypeError(`method "${Utils.isArray(method) ? method[1] : method}" is asynchronous, it can't be called here`);
	}
	return (result instanceof Result ? result.value : result);
};

// calls any method, resolves with Histone value and its state
const callAsync = async (value: any, method: any, args: any[] = [], scope?: any): Promise<Result> => {
	const { state, result: promise } = callHandler(value, method, args, scope);
	const result = (Utils.isPromise(promise) ? await promise : promise);
	if (!(result instanceof Result)) return new Result(toHistone(result), state);
	return new Result(toHistone(result.value), isValidState(result.state) ? result.state : state);
};

const convertResult = (value: any, type?: any) => (
	type === RTTI_R_JS ? callRaw(value, Constants.RTTI_M_TOJS) :
		type === Constants.RTTI_R_STRING ? callRaw(value, 'toString') : value
);

const parseInvokeOptions = (options: any[]) => {
	const { type, scope, values } = parseOptions(options);
	return { type, scope, args: values.length === 1 && Utils.isArray(values[0]) ? values[0] : values };
};

const invoke = async (value: any, method: any, ...options: any[]): Promise<any> => {
	const { type, scope, args } = parseInvokeOptions(options);
	return convertResult((await callAsync(value, method, args, scope)).value, type);
};

// for the places that can't wait, such as toString handler that calls the original method
const invokeSync = (value: any, method: any, ...options: any[]): any => {
	const { type, scope, args } = parseInvokeOptions(options);
	return convertResult(toHistone(callRaw(value, method, args, scope)), type);
};

const register = (type, methodName: string, value, state?, needJSArgs?) => {
	if (!(type instanceof Object)) return false;
	rejectCallbackHandler(value, 3);
	if (registry.has(type)) type = registry.get(type);
	else registry.set(type, type = {});
	if (state instanceof RTTI_R) state = [needJSArgs, needJSArgs = state][0];


	if (value !== RTTI_R_SELF && !Utils.isFunction(value) && !needJSArgs)
		value = toHistone(value);


	if (!isValidState(state)) state = Constants.RTTI_V_CLEAN;
	return (type[String(methodName)] = [state, value, needJSArgs === RTTI_R_JS], true);
};

const unregister = (type, methodName) => {
	if (!registry.has(type)) return false;
	var members = registry.get(type);
	if (!members.hasOwnProperty(methodName = String(methodName))) return false;
	delete members[methodName];
	if (!Object.keys(members).length) registry.delete(type);
	return true;
};

const toHistone = (value) => {

	if (typeof value === 'number' && !isFinite(value))
		value = undefined;

	var type = getType(value);
	if (registry.has(type)) return value;

	if (value instanceof Date) return new HistoneDate(value);


	var key, result = new HistoneArray();



	if (Utils.isArray(value)) {
		for (key = 0; key < value.length; key++) {
			result.set(toHistone(value[key]));
		}
	}


	else for (key in value) {
		if (!value.hasOwnProperty(key)) continue;
		result.set(toHistone(value[key]), key);
	}
	return result;
};

export default {

	$isValidState: isValidState,
	$register: register,
	$unregister: unregister,
	$toHistone: toHistone,
	$toJSON: (value) => callRaw(value, 'toJSON'),
	$toBoolean: (value) => callRaw(value, 'toBoolean'),
	$toString: (value) => callRaw(value, 'toString'),
	$hasMember: (value, member) => getMember(value, member, true),
	$toJavaScript: (value) => callRaw(value, Constants.RTTI_M_TOJS),
	$toNumber: (value, fallback?) => {
		value = callRaw(value, 'toNumber');
		return (Utils.isNumber(value) ? value : fallback);
	},


	$convert: convertResult,
	$invoke: invoke,
	$invokeSync: invokeSync,
	$callAsync: callAsync,
	$callRaw: callRaw,
	$global: new HistoneGlobal,


	$Base: HistoneBase,
	$Undefined: HistoneUndefined,
	$Null: HistoneNull,
	$Boolean: Boolean,
	$Number: Number,
	$String: String,
	$RegExp: RegExp,
	$Macro: HistoneMacro,
	$Array: HistoneArray,
	$Date: HistoneDate,
	$Global: HistoneGlobal,
	$Result: Result,

	// $toAST: toAST,

	$toInt: (value: any, min?: number, max?: number) => {
		if (Utils.isInteger(value = callRaw(value, 'toNumber'))) {
			if (Utils.isNumber(min) && value < min!) return;
			if (Utils.isNumber(max) && value > max!) return;
			return value;
		}
	}

};