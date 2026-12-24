// checked by "npm run typecheck", never executed
import Histone from '../Histone';

const template: Histone.Template = Histone('{{this.name}}', 'http://localhost/');
const length: number = (await template.render<string>({ name: 'x' }, Histone.R_STRING)).length;
const { value, state } = await template.renderWithState<string>();

class MyArray extends Histone.Array {
	first() { return this.getFirst(); }
}

Histone.register(MyArray.prototype, 'test', (self: MyArray) => self.first());
Histone.register(Histone.Global.prototype, 'delay', async (self: any, args: any[]) => {
	await new Promise(resolve => setTimeout(resolve, 1));
	return new Histone.Result(args[0], Histone.V_DIRTY);
});
Histone.setResourceLoader(async (uri, props) => uri + props.method);

const year: number = new Histone.Date('^Y').toJavaScript().getFullYear();
const num: number | string = Histone.toNumber('5', 'none');

// @ts-expect-error template is required
Histone();

// @ts-expect-error callbacks are not supported
Histone.setResourceLoader((uri, ret, props) => ret());

export { year, num, length, value, state };
