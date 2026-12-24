import Utils from '../Utils';
import Result from './Result';
import { parseOptions } from '../options';

class HistoneMacro {

	params: any;
	body: any;
	scope: any;
	args: any[];
	props: any;

	constructor(params?: any, body?: any, scope?: any) {
		this.params = params;
		this.body = body;
		this.scope = scope;
		this.args = [];
	}

	toJavaScript(toJavaScript) {
		return async (...args: any[]) => {
			const { values } = parseOptions(args);
			const { value } = await this.call(values, null);
			return toJavaScript(value);
		};
	}

	clone() {
		return Object.assign(new HistoneMacro(), this);
	}

	bind(args) {
		if (Utils.isArray(args) && args.length) {
			var macro = this.clone();
			macro.args = args.concat(macro.args);
			return macro;
		}
		return this;
	}

	async call(args: any[], scope?: any, mergeSelf?: any): Promise<Result> {


		var index,
			macroBody = this.body,
			macroParams = this.params,
			macroScope = this.scope.extend().enter(scope),
			callArgs = this.args.concat(args),
			selfObj = {
				'callee': this,
				'caller': (scope || macroScope).baseURI,
				'arguments': callArgs
			};

		if (Utils.isObject(mergeSelf)) {
			for (var key in mergeSelf) {
				if (mergeSelf.hasOwnProperty(key)) {
					selfObj[key] = mergeSelf[key];
				}
			}
		}


		macroScope.putVar(selfObj, 0, false);


		for (index = 0; index < macroParams.length; index++) {
			if (Utils.isUndefined(callArgs[index]))
				macroScope.putVar(macroParams[index], index + 1, true);
			else macroScope.putVar(callArgs[index], index + 1, false);
		}

		if (Utils.isFunction(macroBody))
			macroBody = await macroBody(callArgs);

		if (macroBody instanceof Result) return macroBody;

		return macroScope.process(macroBody);


	}
}


export default HistoneMacro;