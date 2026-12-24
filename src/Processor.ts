import RTTI from './RTTI';
import Utils from './Utils';
import Constants from './Constants';
import HistoneMacro from './classes/Macro';
import HistoneArray from './classes/Array';
import HistoneDate from './classes/Date';

type Ret = (value: any, state: number) => void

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

const processArray = (node: any, scope: Processor, ret: Ret, nodeType: number) => {

	let resultState = Constants.RTTI_V_CLEAN;
	const isArray = (nodeType === Constants.AST_ARRAY);
	const result = new HistoneArray();

	Utils.forAsync((next, iteration) => {
		if (!next) return ret(result, resultState);
		processNode(node[iteration], scope, (value, state) => {
			resultState |= state;
			if (state & Constants.RTTI_V_NORET) return ret(value, resultState);
			if (isArray) result.set(value);
			else result.set(value, node[iteration + 1]);
			next();
		});
	}, 1, node.length - 1, isArray ? 1 : 2);
}

const processLogical = (node: any, scope: Processor, ret: Ret) => (
	processNode(node[1], scope, (result, resultState) => {
		if (resultState & Constants.RTTI_V_NORET) return ret(result, resultState);
		let bResult = RTTI.$toBoolean(result);
		switch (node[0]) {
			case Constants.AST_NOT: ret(!bResult, resultState); break;
			case Constants.AST_AND: bResult = !bResult;
			default: if (bResult) ret(result, resultState);
			else processNode(node[2], scope, (value, state) => ret(value, resultState | state));
		}
	})
)

const processTernary = (node: any, scope: Processor, ret: Ret) => (
	processNode(node[1], scope, (value, resultState) => {
		if (resultState & Constants.RTTI_V_NORET) return ret(value, resultState);
		if (RTTI.$toBoolean(value)) {
			processNode(node[2], scope, (value, valueState) => ret(value, resultState | valueState))
		} else if (node.length > 3) {
			processNode(node[3], scope, (value, valueState) => ret(value, resultState | valueState))
		} else {
			ret(undefined, resultState);
		}
	})
)

const processUnaryMinus = (node: any, scope: Processor, ret: Ret) => (
	processNode(node[1], scope, (value, valueState) => {
		if (valueState & Constants.RTTI_V_NORET) return ret(value, valueState);
		value = RTTI.$toNumber(value);
		ret(value && -value, valueState);
	})
)

const processBitwise = (node: any, scope: Processor, ret: Ret) => (
	processNode(node[1], scope, (left, leftState) => {
		if (leftState & Constants.RTTI_V_NORET) return ret(left, leftState);
		left = (Utils.isNumber(left = RTTI.$toNumber(left)) ? left | 0 : 0);
		if (node[0] === Constants.AST_BNOT) ret(~left, leftState);
		else processNode(node[2], scope, (right, rightState) => {
			leftState |= rightState;
			if (rightState & Constants.RTTI_V_NORET) return ret(right, leftState);
			right = (Utils.isNumber(right = RTTI.$toNumber(right)) ? right | 0 : 0);
			switch (node[0]) {
				case Constants.AST_BOR: left |= right; break;
				case Constants.AST_BXOR: left ^= right; break;
				case Constants.AST_BAND: left &= right; break;
				case Constants.AST_BLS: left <<= right; break;
				case Constants.AST_BRS: left >>= right; break;
			}
			ret(left, leftState);
		});
	})
)

const processComparison = (node: any, scope: Processor, ret: Ret) => (
	processNode(node[1], scope, (left, leftState) => {
		if (leftState & Constants.RTTI_V_NORET) return ret(left, leftState);
		processNode(node[2], scope, (right, rightState) => {
			leftState |= rightState;
			if (rightState & Constants.RTTI_V_NORET) return ret(right, leftState);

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

				else if ([Constants.AST_EQ, Constants.AST_NEQ].indexOf(node[0]) === -1) {
					left = left.length;
					right = right.length;
				}


			}



			switch (node[0]) {
				case Constants.AST_EQ: left = left === right; break;
				case Constants.AST_NEQ: left = left !== right; break;
				case Constants.AST_LT: left = left < right; break;
				case Constants.AST_GT: left = left > right; break;
				case Constants.AST_LE: left = left <= right; break;
				case Constants.AST_GE: left = left >= right; break;
			}

			ret(left, leftState);
		});
	})
)

const processArithmetical = (node: any, scope: Processor, ret: Ret) => (
	processNode(node[1], scope, (left, leftState) => {
		if (leftState & Constants.RTTI_V_NORET) return ret(left, leftState);
		if ((left = RTTI.$toNumber(left)) === undefined) return ret(undefined, leftState);
		processNode(node[2], scope, (right, rightState) => {
			leftState |= rightState;
			if (rightState & Constants.RTTI_V_NORET) return ret(right, leftState);
			if ((right = RTTI.$toNumber(right)) === undefined) left = undefined;
			else switch (node[0]) {
				case Constants.AST_SUB: left -= right; break;
				case Constants.AST_MUL: left *= right; break;
				case Constants.AST_DIV: left /= right; break;
				case Constants.AST_MOD: left %= right; break;
			}
			ret(Utils.isNumber(left) ? left : undefined, leftState);
		});
	})
)

const processAddition = (node: any, scope: Processor, ret: Ret) => (
	processNode(node[1], scope, (left, leftState) => {
		if (leftState & Constants.RTTI_V_NORET) return ret(left, leftState);
		processNode(node[2], scope, (right, rightState) => {
			leftState |= rightState;
			if (rightState & Constants.RTTI_V_NORET) return ret(right, leftState);
			transform: {
				if (!(Utils.isString(left) || Utils.isString(right))) {

					if (left instanceof HistoneArray && right instanceof HistoneArray) {
						left = left.concat(right);
						break transform;
					}

					const nLeft = RTTI.$toNumber(left), nRight = RTTI.$toNumber(right);

					if (Utils.isNumber(nLeft)) {
						left = (Utils.isNumber(nRight) ? nLeft + nRight : undefined);
						break transform;
					}

					if (Utils.isNumber(nRight)) {
						left = (Utils.isNumber(nLeft) ? nLeft + nRight : undefined);
						break transform;
					}

				}

				left = RTTI.$toString(left) + RTTI.$toString(right);

			}
			ret(left, leftState);
		});
	})
)

const processCall = (node: any, scope: Processor, ret: Ret, apply = false) => {

	const values: any[] = [];
	let resultState = Constants.RTTI_V_CLEAN;

	Utils.forAsync((iterator, iteration) => {

		if (iterator) processNode(node[iteration], scope, (value, state) => {
			resultState |= state;
			if (state & Constants.RTTI_V_NORET) return ret(value, resultState);
			values.push(value);
			iterator();
		});

		else RTTI.$call(
			values.pop(),
			node[1],
			// the only argument of AST_APPLY is an array of arguments
			apply ? values[0].getValues() : values,
			(value, state) => ret(value, resultState | state),
			scope
		);

	}, 2, node.length - 1);
}

const processRef = (node: any, scope: Processor): [number, number] => {
	let result = node[1];
	result = (result ? scope.parents[result - 1] : scope).variables[node[2]];
	return [result[0], result[1]];
}

const processVarSuppress = (node: any, scope: Processor, ret: Ret) => (
	processNode(node[1], scope, (value, state) => {
		if (state & Constants.RTTI_V_NORET) return ret(value, state);
		if (node[0] === Constants.AST_VAR) scope.putVar(value, node[2], true, state);
		ret('', state);
	})
)

const processMacro = (node: any, scope: Processor, ret: Ret) => {

	let params, resultState;

	if (Utils.isArray(params = node[1])) {
		resultState = Constants.RTTI_V_CLEAN;
		while (params.length) {
			resultState |= processRef(params.shift(), scope)[1];
			if (resultState & Constants.RTTI_V_DIRTY) break;
		}
		node[1] = resultState;
	} else resultState = params;

	params = new Array(node[3] || 0);

	Utils.forAsync((iterator, iteration) => {
		if (!iterator) return ret(new HistoneMacro(params, node[2], scope), resultState);
		processNode(node[iteration + 1], scope, (value, valueState) => {
			resultState |= valueState;
			if (resultState & Constants.RTTI_V_NORET) return ret(value, resultState);
			params[node[iteration]] = value;
			iterator();
		});
	}, 4, node.length - 1, 2);
}

const processIf = (node: any, scope: Processor, retn: Ret, retf: Ret, start: number) => {

	const last = node.length - 1;
	let resultState = Constants.RTTI_V_CLEAN;

	Utils.forAsync((iterator, iteration) => {


		if (!iterator) return retn('', resultState);

		if (iteration === last) {
			processNode(
				node[iteration],
				scope.extend(),
				(value, state) => retn(value, resultState | state),
				(value, state) => retf(value, resultState | state)
			);
		} else {
			processNode(node[iteration + 1], scope, (value, state) => {
				resultState |= state;
				if (resultState & Constants.RTTI_V_NORET) return retf(value, resultState);
				if (!RTTI.$toBoolean(value)) return iterator();
				processNode(
					node[iteration],
					scope.extend(),
					(value, state) => retn(value, resultState | state),
					(value, state) => retf(value, resultState | state)
				);
			})
		}


	}, start, last, 2);
}

const processNodeList = (node: any, scope: Processor, retn: Ret, retf: Ret) => {

	let result = '', resultState = Constants.RTTI_V_CLEAN;

	Utils.forAsync((iterator, iteration) => {
		if (!iterator) return retn(result, resultState);
		processNode(node[iteration], scope, (value, state) => {

			resultState |= state;

			if (state & Constants.RTTI_V_NORET) {
				retf(value, resultState);
			}

			else if (value instanceof BreakOrContinue) {
				retn(value.extend(result), resultState);
			}

			else {
				result += RTTI.$toString(value);
				iterator();
			}

		}, (value, state) => retf(value, resultState | state));
	}, 1, node.length - 1);
}

const processWhile = (node: any, scope: Processor, retn: Ret, retf: Ret) => {

	let loopScope, result = '', resultState = Constants.RTTI_V_CLEAN;
	const loopBody = node[1], loopCondition = (node.length > 2 ? node[2] : true);

	Utils.forAsync((iterator, iteration) => {

		processNode(loopCondition, scope, (condition, state) => {
			resultState |= state;

			if (state & Constants.RTTI_V_NORET) return retf(condition, resultState);

			if (!RTTI.$toBoolean(condition)) return retn(result, resultState);

			loopScope = scope.extend();

			loopScope.putVar({ iteration, condition }, 0, false);

			processNode(loopBody, loopScope, (value, state) => {

				resultState |= state;

				if (state & Constants.RTTI_V_NORET) return retf(value, resultState);

				if (!(value instanceof BreakOrContinue)) {
					result += value;
					iterator();
				}

				else if (value.extend(result).level) {
					value.level--;
					retn(value, resultState);
				}

				else if (value.toContinue) {
					result = value.result;
					iterator();
				}

				else {
					retn(value.result, resultState);
				}

			}, retf);

		}, retf);

	});
}

const processFor = (node: any, scope: Processor, retn: Ret, retf: Ret) => (
	processNode(node[4], scope, (collection, resultState) => {
		if (resultState & Constants.RTTI_V_NORET) return retf(collection, resultState);
		if (collection instanceof HistoneArray && collection.getLength()) {

			let loopScope, result = '';

			const
				keyIndex = node[1],
				valIndex = node[2],
				loopBody = node[3];

			collection.forEachAsync((next, value, key, index, last) => {


				if (next) {

					loopScope = scope.extend();

					loopScope.putVar({ key, value, index, last }, 0, false);

					if (keyIndex) loopScope.putVar(key, keyIndex, true);
					if (valIndex) loopScope.putVar(value, valIndex, true);

					processNode(loopBody, loopScope, (value, state) => {

						resultState |= state;

						if (state & Constants.RTTI_V_NORET) return retf(value, resultState);


						if (!(value instanceof BreakOrContinue)) {
							result += value;
							next();
						}

						else if (value.extend(result).level) {
							value.level--;
							retn(value, resultState);
						}

						else if (value.toContinue) {
							result = value.result;
							next();
						}

						else {
							retn(value.result, resultState);
						}


					}, retf);

				} else retn(result, resultState);


			});



		} else processIf(node, scope, (value, state) => {
			resultState |= state;
			if (state & Constants.RTTI_V_NORET) return retf(value, resultState);
			retn(value, resultState);
		}, (value, state) => {
			resultState |= state;
			if (state & Constants.RTTI_V_NORET) return retf(value, resultState);
			retf(value, resultState);
		}, 5);
	})
)

const processNode = (node: any, scope: Processor, retn: Ret, retf?: Ret) => {

	if (!Utils.isArray(node)) return retn(node, Constants.RTTI_V_CLEAN);

	switch (node[0]) {

		case Constants.AST_UNDEFINED: retn(undefined, Constants.RTTI_V_CLEAN); break;
		case Constants.AST_THIS: retn(scope.thisObj, Constants.RTTI_V_DIRTY); break;
		case Constants.AST_GLOBAL: retn(RTTI.$global, Constants.RTTI_V_CLEAN); break;
		case Constants.AST_REGEXP: retn(new RegExp(node[1], node[2] || ''), Constants.RTTI_V_CLEAN); break;
		case Constants.AST_TREE: retn(JSON.stringify(node[1]), Constants.RTTI_V_CLEAN); break;

		case Constants.AST_ARRAY:
		case Constants.AST_OBJECT: processArray(node, scope, retn, node[0]); break;
		case Constants.AST_USUB: processUnaryMinus(node, scope, retn); break;
		case Constants.AST_ADD: processAddition(node, scope, retn); break;

		case Constants.AST_CALL:
		case Constants.AST_APPLY: processCall(node, scope, retn, node[0] === Constants.AST_APPLY); break;

		case Constants.AST_TERNARY: processTernary(node, scope, retn); break;
		case Constants.AST_MACRO: processMacro(node, scope, retn); break;
		case Constants.AST_REF: retn(...processRef(node, scope)); break;

		case Constants.AST_OR:
		case Constants.AST_NOT:
		case Constants.AST_AND: processLogical(node, scope, retn); break;

		case Constants.AST_SUB:
		case Constants.AST_MUL:
		case Constants.AST_DIV:
		case Constants.AST_MOD: processArithmetical(node, scope, retn); break;

		case Constants.AST_EQ:
		case Constants.AST_NEQ:
		case Constants.AST_LT:
		case Constants.AST_GT:
		case Constants.AST_LE:
		case Constants.AST_GE: processComparison(node, scope, retn); break;

		case Constants.AST_BLS:
		case Constants.AST_BRS:
		case Constants.AST_BOR:
		case Constants.AST_BXOR:
		case Constants.AST_BAND:
		case Constants.AST_BNOT: processBitwise(node, scope, retn); break;

		case Constants.AST_VAR:
		case Constants.AST_SUPPRESS: processVarSuppress(node, scope, retn); break;

		case Constants.AST_IF: processIf(node, scope, retn, retf || retn, 1); break;
		case Constants.AST_NODELIST: processNodeList(node, scope, retn, retf || retn); break;
		case Constants.AST_NODES: processNodeList(node, scope.extend(), retn, retn); break;
		case Constants.AST_FOR: processFor(node, scope, retn, retf || retn); break;
		case Constants.AST_WHILE: processWhile(node, scope, retn, retf || retn); break;
		case Constants.AST_RETURN: processNode(node[1], scope, retf || retn); break;

		case Constants.AST_BREAK:
		case Constants.AST_CONTINUE:
			retn(new BreakOrContinue(node[1], node[0] === Constants.AST_CONTINUE), Constants.RTTI_V_CLEAN); break;

		default: throw ('UNKNWON_NODE_TYPE: ' + node[0]);
	}
}

class Processor extends Constants.PROCESSOR {

	thisObj: any;
	shadowObj: any;
	baseURI: string;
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
		scope.parents = [this, ...this.parents];
		return scope;
	};

	process(node: any, ret: Ret) {
		processNode(node, this, ret);
	};
}

export default Processor;