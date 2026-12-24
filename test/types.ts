// checked by "npm run typecheck", never executed
import Histone from '../Histone';

const template: Histone.Template = Histone('{{this.name}}', 'http://localhost/');
template.render((result: string) => result.length, { name: 'x' }, Histone.R_STRING);

class MyArray extends Histone.Array {
	first() { return this.getFirst(); }
}

Histone.register(MyArray.prototype, 'test', (self: MyArray) => self.first());
Histone.register(Histone.Global.prototype, 'delay', (self: any, args: any[], scope: any, ret: Histone.Callback) => {
	setTimeout(() => ret(args[0]), 1);
});
Histone.setResourceLoader((uri, ret, props) => ret(uri + props.method));

const year: number = new Histone.Date('^Y').toJavaScript().getFullYear();
const num: number | string = Histone.toNumber('5', 'none');

// @ts-expect-error template is required
Histone();

export { year, num };
