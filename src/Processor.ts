import RTTI from './RTTI';
import Utils from './Utils';
import Constants from './Constants';
import Result from './classes/Result';
import HistoneMacro from './classes/Macro';
import HistoneArray from './classes/Array';
import HistoneDate from './classes/Date';

const { RTTI_V_CLEAN, RTTI_V_DIRTY, RTTI_V_NORET } = Constants;

// nested macro calls and required templates
const MAX_DEPTH = 10000;

class BreakOrContinue {

	level: number;
	result: string;
	toContinue: boolean;

	constructor(level: number, toContinue: boolean) {
		this.result = '';
		this.level = level;
		this.toContinue = toContinue;
	}

	extend(value: string) {
		this.result = value + this.result;
		return this;
	};
}

const processArray = async (node: any, scope: Processor) => {
	let state = RTTI_V_CLEAN;
	const isArray = (node[0] === Constants.AST_ARRAY);
	const result = new HistoneArray();
	for (let c = 1; c < node.length; c += isArray ? 1 : 2) {
		const item = await processNode(node[c], scope);
		state |= item.state;
		if (item.state & RTTI_V_NORET) return new Result(item.value, state);
		if (isArray) result.set(item.value);
		else result.set(item.value, node[c + 1]);
	}
	return new Result(result, state);
};

const processLogical = async (node: any, scope: Processor) => {
	const left = await processNode(node[1], scope);
	if (left.state & RTTI_V_NORET) return new Result(left.value, left.state);
	const isTrue = RTTI.$toBoolean(left.value);
	if (node[0] === Constants.AST_NOT) return new Result(!isTrue, left.state);
	if (isTrue === (node[0] === Constants.AST_OR)) return new Result(left.value, left.state);
	const right = await processNode(node[2], scope);
	return new Result(right.value, left.state | right.state);
};

const processTernary = async (node: any, scope: Processor) => {
	const condition = await processNode(node[1], scope);
	if (condition.state & RTTI_V_NORET) return new Result(condition.value, condition.state);
	const branch = RTTI.$toBoolean(condition.value) ? 2 : 3;
	if (branch >= node.length) return new Result(undefined, condition.state);
	const result = await processNode(node[branch], scope);
	return new Result(result.value, condition.state | result.state);
};

const processUnaryMinus = async (node: any, scope: Processor) => {
	const { value, state } = await processNode(node[1], scope);
	if (state & RTTI_V_NORET) return new Result(value, state);
	const number = RTTI.$toNumber(value);
	return new Result(number && -number, state);
};

const processBitwiseNot = async (node: any, scope: Processor) => {
	const { value, state } = await processNode(node[1], scope);
	if (state & RTTI_V_NORET) return new Result(value, state);
	return new Result(~RTTI.$toNumber(value, 0), state);
};

// evaluates both operands and passes their values to the operator
const processBinary = async (
	node: any, scope: Processor,
	operator: (type: number, left: any, right: any) => any
) => {
	// operands are often ready, waiting for them would only slow it down
	let left = processNode(node[1], scope);
	if (left instanceof Promise) left = await left;
	if (left.state & RTTI_V_NORET) return new Result(left.value, left.state);
	let right = processNode(node[2], scope);
	if (right instanceof Promise) right = await right;
	const state = left.state | right.state;
	if (right.state & RTTI_V_NORET) return new Result(right.value, state);
	return new Result(operator(node[0], left.value, right.value), state);
};

const bitwise = (type: number, left: any, right: any) => {
	left = RTTI.$toNumber(left, 0), right = RTTI.$toNumber(right, 0);
	switch (type) {
		case Constants.AST_BOR: return left | right;
		case Constants.AST_BXOR: return left ^ right;
		case Constants.AST_BAND: return left & right;
		case Constants.AST_BLS: return left << right;
		case Constants.AST_BRS: return left >> right;
	}
};

const comparison = (type: number, left: any, right: any) => {

	// String OP Number
	if (Utils.isString(left) && Utils.isNumber(right)) {
		if (Utils.isString(left = RTTI.$toNumber(left, left))) {
			right = RTTI.$toString(right);
		}
	}

	// Number OP String
	else if (Utils.isNumber(left) && Utils.isString(right)) {
		if (Utils.isString(right = RTTI.$toNumber(right, right))) {
			left = RTTI.$toString(left);
		}
	}

	// Date OP Date
	else if (left instanceof HistoneDate && right instanceof HistoneDate) {
		left = left.toJavaScript().getTime();
		right = right.toJavaScript().getTime();
	}

	if (!Utils.isNumber(left) || !Utils.isNumber(right)) {


		if (!Utils.isString(left) || !Utils.isString(right)) {
			left = RTTI.$toBoolean(left);
			right = RTTI.$toBoolean(right);
		}

		else if ([Constants.AST_EQ, Constants.AST_NEQ].indexOf(type) === -1) {
			left = left.length;
			right = right.length;
		}


	}



	switch (type) {
		case Constants.AST_EQ: return left === right;
		case Constants.AST_NEQ: return left !== right;
		case Constants.AST_LT: return left < right;
		case Constants.AST_GT: return left > right;
		case Constants.AST_LE: return left <= right;
		case Constants.AST_GE: return left >= right;
	}
};

const arithmetical = (type: number, left: any, right: any) => {
	left = RTTI.$toNumber(left), right = RTTI.$toNumber(right);
	if (left === undefined || right === undefined) return;
	switch (type) {
		case Constants.AST_SUB: left -= right; break;
		case Constants.AST_MUL: left *= right; break;
		case Constants.AST_DIV: left /= right; break;
		case Constants.AST_MOD: left %= right; break;
	}
	if (Utils.isNumber(left)) return left;
};

const addition = (type: number, left: any, right: any) => {
	if (!Utils.isString(left) && !Utils.isString(right)) {
		if (left instanceof HistoneArray && right instanceof HistoneArray) return left.concat(right);
		const nLeft = RTTI.$toNumber(left), nRight = RTTI.$toNumber(right);
		if (Utils.isNumber(nLeft) && Utils.isNumber(nRight)) return nLeft + nRight;
		if (Utils.isNumber(nLeft) || Utils.isNumber(nRight)) return;
	}
	return RTTI.$toString(left) + RTTI.$toString(right);
};

const processCall = async (node: any, scope: Processor) => {
	const values: any[] = [];
	let state = RTTI_V_CLEAN;
	for (let c = 2; c < node.length; c++) {
		let arg = processNode(node[c], scope);
		if (arg instanceof Promise) arg = await arg;
		state |= arg.state;
		if (arg.state & RTTI_V_NORET) return new Result(arg.value, state);
		values.push(arg.value);
	}
	const subject = values.pop();
	// the only argument of AST_APPLY is an array of arguments
	const args = (node[0] === Constants.AST_APPLY ? values[0].getValues() : values);
	const result = await RTTI.$callAsync(subject, node[1], args, scope);
	return new Result(result.value, state | result.state);
};

const processRef = (node: any, scope: Processor): [any, number] => (
	(node[1] ? scope.parents[node[1] - 1] : scope).variables[node[2]]
);

const processVarSuppress = async (node: any, scope: Processor) => {
	const { value, state } = await processNode(node[1], scope);
	if (state & RTTI_V_NORET) return new Result(value, state);
	if (node[0] === Constants.AST_VAR) scope.putVar(value, node[2], true, state);
	return new Result('', state);
};

const processMacro = async (node: any, scope: Processor) => {

	let state = node[1];

	// list of the outer variables is replaced with their state
	if (Utils.isArray(state)) {
		const refs = state;
		state = RTTI_V_CLEAN;
		while (refs.length) {
			state |= processRef(refs.shift(), scope)[1];
			if (state & RTTI_V_DIRTY) break;
		}
		node[1] = state;
	}

	const params = new Array(node[3] || 0);

	for (let c = 4; c < node.length; c += 2) {
		const param = await processNode(node[c + 1], scope);
		state |= param.state;
		if (state & RTTI_V_NORET) return new Result(param.value, state);
		params[node[c]] = param.value;
	}

	return new Result(new HistoneMacro(params, node[2], scope), state);
};

const processIf = async (node: any, scope: Processor, start: number) => {

	let state = RTTI_V_CLEAN;

	// pairs of body and condition, the last body can go without condition
	for (let c = start; c < node.length; c += 2) {
		if (c + 1 < node.length) {
			const condition = await processNode(node[c + 1], scope);
			state |= condition.state;
			if (state & RTTI_V_NORET) return new Result(condition.value, state, true);
			if (!RTTI.$toBoolean(condition.value)) continue;
		}
		const body = await processNode(node[c], scope.extend());
		return new Result(body.value, state | body.state, body.isReturn);
	}

	return new Result('', state);
};

const processNodeList = async (node: any, scope: Processor) => {

	let result = '', state = RTTI_V_CLEAN;

	for (let c = 1; c < node.length; c++) {
		let item = processNode(node[c], scope);
		if (item instanceof Promise) item = await item;
		const { value, state: valueState, isReturn } = item;
		state |= valueState;
		if (isReturn || valueState & RTTI_V_NORET) return new Result(value, state, true);
		if (value instanceof BreakOrContinue) return new Result(value.extend(result), state);
		result += RTTI.$toString(value);
	}

	return new Result(result, state);
};

const processNodes = async (node: any, scope: Processor) => {
	const { value, state } = await processNodeList(node, scope.extend());
	return new Result(value, state);
};

// collects the output of the loop, "add" returns the result if the loop must be stopped
class LoopOutput {

	result = '';
	state = RTTI_V_CLEAN;

	add({ value, state, isReturn }: Result): Result | undefined {

		this.state |= state;

		if (isReturn || state & RTTI_V_NORET)
			return new Result(value, this.state, true);

		if (!(value instanceof BreakOrContinue)) {
			this.result += value;
		}

		else if (value.extend(this.result).level) {
			value.level--;
			return new Result(value, this.state);
		}

		else {
			this.result = value.result;
			if (!value.toContinue) return this.finish();
		}
	}

	finish() {
		return new Result(this.result, this.state);
	}
}

const processWhile = async (node: any, scope: Processor) => {

	const output = new LoopOutput();

	for (let iteration = 0; ; iteration++) {

		const { value: condition, state } = await processNode(node.length > 2 ? node[2] : true, scope);
		output.state |= state;

		if (state & RTTI_V_NORET) return new Result(condition, output.state, true);
		if (!RTTI.$toBoolean(condition)) return output.finish();

		const loopScope = scope.extend();
		loopScope.putVar({ iteration, condition }, 0, false);

		const stopped = output.add(await processNode(node[1], loopScope));
		if (stopped) return stopped;
	}
};

const processFor = async (node: any, scope: Processor) => {

	const [, keyIndex, valIndex, loopBody] = node;
	const { value: collection, state } = await processNode(node[4], scope);

	if (state & RTTI_V_NORET) return new Result(collection, state, true);

	if (!(collection instanceof HistoneArray) || !collection.getLength()) {
		const result = await processIf(node, scope, 5);
		return new Result(result.value, state | result.state, result.isReturn);
	}

	const output = new LoopOutput(),
		keys = collection.getKeys(),
		values = collection.getValues(),
		last = values.length - 1;

	output.state |= state;

	for (let index = 0; index <= last; index++) {

		const key = keys[index], value = values[index], loopScope = scope.extend();

		loopScope.putVar({ key, value, index, last }, 0, false);
		if (keyIndex) loopScope.putVar(key, keyIndex, true);
		if (valIndex) loopScope.putVar(value, valIndex, true);

		const stopped = output.add(await processNode(loopBody, loopScope));
		if (stopped) return stopped;
	}

	return output.finish();
};

const processReturn = async (node: any, scope: Processor) => {
	const { value, state } = await processNode(node[1], scope);
	return new Result(value, state, true);
};

// constants and references are returned without creating a promise
const processNode = (node: any, scope: Processor): Result | Promise<Result> => {

	if (!Utils.isArray(node)) return new Result(node);

	switch (node[0]) {

		case Constants.AST_UNDEFINED: return new Result(undefined);
		case Constants.AST_THIS: return new Result(scope.thisObj, RTTI_V_DIRTY);
		case Constants.AST_GLOBAL: return new Result(RTTI.$global);
		case Constants.AST_REGEXP: return new Result(new RegExp(node[1], node[2] || ''));
		case Constants.AST_TREE: return new Result(JSON.stringify(node[1]));
		case Constants.AST_REF: return new Result(...processRef(node, scope));

		case Constants.AST_ARRAY:
		case Constants.AST_OBJECT: return processArray(node, scope);
		case Constants.AST_USUB: return processUnaryMinus(node, scope);
		case Constants.AST_ADD: return processBinary(node, scope, addition);

		case Constants.AST_CALL:
		case Constants.AST_APPLY: return processCall(node, scope);

		case Constants.AST_TERNARY: return processTernary(node, scope);
		case Constants.AST_MACRO: return processMacro(node, scope);

		case Constants.AST_OR:
		case Constants.AST_NOT:
		case Constants.AST_AND: return processLogical(node, scope);

		case Constants.AST_SUB:
		case Constants.AST_MUL:
		case Constants.AST_DIV:
		case Constants.AST_MOD: return processBinary(node, scope, arithmetical);

		case Constants.AST_EQ:
		case Constants.AST_NEQ:
		case Constants.AST_LT:
		case Constants.AST_GT:
		case Constants.AST_LE:
		case Constants.AST_GE: return processBinary(node, scope, comparison);

		case Constants.AST_BLS:
		case Constants.AST_BRS:
		case Constants.AST_BOR:
		case Constants.AST_BXOR:
		case Constants.AST_BAND: return processBinary(node, scope, bitwise);
		case Constants.AST_BNOT: return processBitwiseNot(node, scope);

		case Constants.AST_VAR:
		case Constants.AST_SUPPRESS: return processVarSuppress(node, scope);

		case Constants.AST_IF: return processIf(node, scope, 1);
		case Constants.AST_NODELIST: return processNodeList(node, scope);
		case Constants.AST_NODES: return processNodes(node, scope);
		case Constants.AST_FOR: return processFor(node, scope);
		case Constants.AST_WHILE: return processWhile(node, scope);
		case Constants.AST_RETURN: return processReturn(node, scope);

		case Constants.AST_BREAK:
		case Constants.AST_CONTINUE:
			return new Result(new BreakOrContinue(node[1], node[0] === Constants.AST_CONTINUE));

		default: throw new Error('UNKNOWN_NODE_TYPE: ' + node[0]);
	}
};

class Processor extends Constants.PROCESSOR {

	thisObj: any;
	shadowObj: any;
	baseURI: string;
	depth = 0;
	variables: { [key: string]: [any, any] };
	parents: Processor[];

	constructor(baseURI: string, thisObj?: any, shadowObj?: any) {
		super();
		this.parents = [];
		this.variables = {};
		this.baseURI = baseURI;
		this.shadowObj = shadowObj;
		this.thisObj = RTTI.$toHistone(thisObj);
	}

	putVar(value: any, index: number, raw?: boolean, state?: number) {
		if (!raw) value = RTTI.$toHistone(value);
		if (!RTTI.$isValidState(state)) state = Constants.RTTI_V_CLEAN;
		return this.variables[index] = [value, state];
	};

	extend() {
		const scope = new Processor(this.baseURI, this.thisObj, this.shadowObj);
		scope.depth = this.depth;
		scope.parents = [this, ...this.parents];
		return scope;
	};

	/** Scope for the code called from "caller": promises don't overflow the stack, so depth is limited here. */
	enter(caller?: Processor) {
		this.depth = (caller ? caller.depth : 0) + 1;
		if (this.depth > MAX_DEPTH) throw new RangeError('Maximum call depth exceeded');
		return this;
	}

	async process(node: any) {
		const { value, state } = await processNode(node, this);
		return new Result(value, state);
	};
}

export default Processor;