import RTTI from './RTTI';
import Constants from './Constants';
import Processor from './Processor';

const
	RTTI_R = Constants.RTTI_R,
	RTTI_R_JS = Constants.RTTI_R_JS,
	RTTI_R_STRING = Constants.RTTI_R_STRING,
	RTTI_R_HISTONE = Constants.RTTI_R_HISTONE;

const aSorter = (a: any, b: any) => (
	(a instanceof RTTI_R ? 1 : a instanceof Function ? 2 : 3) -
	(b instanceof RTTI_R ? 1 : b instanceof Function ? 2 : 3)
);


class Template {

	baseURI: string;
	templateAST: any;

	constructor(templateAST: any, baseURI: string) {
		this.baseURI = baseURI;
		this.templateAST = templateAST;
	}

	getBaseURI() {
		return this.baseURI;
	}

	getAST() {
		return this.templateAST;
	}

	render(...renderArgs: any[]) {

		var ret: any, type: any = RTTI_R_HISTONE,
			args = renderArgs.sort(aSorter);


		if (args[0] instanceof RTTI_R) type = args.shift();
		if (args[0] instanceof Function) ret = args.shift();

		new Processor(this.baseURI, args[0], args[1])
			.process(this.templateAST, (result, state) => {

				if (type === RTTI_R_JS)
					result = RTTI.$toJavaScript(result);

				else if (type === RTTI_R_STRING)
					result = RTTI.$toString(result);

				if (ret) ret(result, state), ret = undefined; else ret = result;
			});

		return ret;
	};
}

export default Template;