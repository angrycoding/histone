import RTTI from './RTTI';
import Processor from './Processor';
import Result from './classes/Result';
import { parseOptions } from './options';

const { $convert: convertResult } = RTTI;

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

	/** Resolves with the result converted to the requested type. */
	async render(...options: any[]): Promise<any> {
		return (await this.renderWithState(...options)).value;
	}

	/** Same as render, but also tells if the result can be cached. */
	async renderWithState(...options: any[]): Promise<Result> {
		const { type, values } = parseOptions(options);
		const { value, state } = await new Processor(this.baseURI, values[0], values[1]).process(this.templateAST);
		return new Result(convertResult(value, type), state);
	}
}

export default Template;
