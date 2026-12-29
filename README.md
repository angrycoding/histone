# Histone: async template engine for JavaScript and TypeScript

**Histone is a template engine for Node.js and browsers. It renders HTML, e-mails, configs or any other text, and waits for asynchronous data right inside the template.**

[![npm version](https://badge.fury.io/js/histone.svg)](https://npmjs.org/package/histone) [![CI](https://github.com/angrycoding/histone/actions/workflows/ci.yml/badge.svg)](https://github.com/angrycoding/histone/actions/workflows/ci.yml)

- **Asynchronous.** Any method can return a promise, there is no `await` in the template: `{{loadJSON('user.json').name}}`.
- **A real language.** Variables, loops, conditions, macros with closures, regular expressions, dates, and [about 100 built-in methods](docs/language/Built-in-methods.md).
- **Extensible.** Add your own methods and data types with [one function](docs/api/Histone.register.md).
- **Returns data, not only text.** A template can return arrays, objects, dates or functions.
- **Precompiled templates.** Convert templates to JSON at build time and skip the parser in production.
- **Small.** One ES module without dependencies, TypeScript declarations are included.

[Playground](https://angrycoding.github.io/histone/) · [Documentation](docs/README.md) · [Built-in methods](docs/language/Built-in-methods.md) · [JavaScript API](docs/README.md#javascript-api) · [FAQ](#faq) · [Support the project](#support-the-project)

### Installation

```bash
yarn add histone
```

```javascript
import Histone from 'histone';

const template = Histone('{{for user in this}}{{user.name->toUpperCase}} {{/for}}');
console.info(await template.render([{ name: 'Ann' }, { name: 'Bob' }])); // ANN BOB
```

### Playground

Edit a template and its data and see the result as HTML or text: [angrycoding.github.io/histone](https://angrycoding.github.io/histone/). To run the same page locally, use `yarn demo`. There are seven examples in [demo/demos](demo/demos): infinite calendar, Game of Life, bar chart, JSON to TypeScript converter, order e-mail, weather forecast, and Mandelbrot set.

Elements of the output can change the data: a click on `<button data-set="1">` replaces the whole data with `1`, and `data-set='{"page": 2}'` changes only one field. This is a feature of the playground, not of the engine.

Syntax highlighting for VS Code is in [editors/vscode](editors/vscode).

### Things to know

* **Output is not escaped.** Values are inserted as is, so when you generate HTML, escape everything that comes from the user: `{{this.name->htmlentities}}`, otherwise your page is open to XSS.
* **Strings are compared by length** when you use `<`, `>`, `<=` and `>=`: `'b' < 'aa'` is true. Operators `=` and `!=` compare the contents.
* **Syntax errors are thrown** by `Histone(template)` as `Error` with `name` equal to `HistoneSyntaxError`, and with `baseURI` and `lineNumber` properties.
* **Default language is English**, use `Histone.setLanguage('ru')` to switch to Russian.

### FAQ

#### How do I load JSON or a file inside a template?

Set the loader once, then call `loadJSON`, `loadText` or `require`. The template waits for the result:

```javascript
import FS from 'node:fs/promises';
import Histone from 'histone';

Histone.setResourceLoader((uri) => FS.readFile(uri, 'utf8'));
console.info(await Histone('{{loadJSON("package.json").name}}').render());
```

In a browser use `fetch`: `Histone.setResourceLoader(async (uri) => (await fetch(uri)).text())`. There is no default loader, without it these methods return undefined.

#### How do I call my own async function from a template?

Register it as a method, promises are awaited:

```javascript
Histone.register(Histone.Global.prototype, 'getUser', async (self, [id]) => ({ id, name: 'Ann' }));
console.info(await Histone('{{getUser(5).name}}').render()); // Ann
```

Functions and promises passed inside of the data are not called or awaited.

#### How do I use Histone with Express?

```javascript
import FS from 'node:fs/promises';
import Path from 'node:path';
import Express from 'express';
import Histone from 'histone';

const app = Express();

Histone.setResourceLoader((uri) => FS.readFile(uri, 'utf8'));

app.engine('tpl', (path, data, done) => {
    Histone.require(path, data, Histone.R_STRING).then(html => done(null, html), done);
});
app.set('view engine', 'tpl');
app.set('views', Path.resolve('views'));

// renders views/index.tpl
app.get('/', (request, response) => response.render('index', { name: 'Ann' }));

app.listen(3000);
```

#### How do I precompile templates?

Save the parsed template as JSON at build time, and pass it to `Histone` instead of the source:

```javascript
const json = JSON.stringify(Histone('Hello, {{this.name}}!').getAST());
console.info(await Histone(JSON.parse(json)).render({ name: 'Ann' })); // Hello, Ann!
```

#### Why does the template print nothing?

Unknown keys and methods give undefined, which is printed as an empty string. Most often it's a dot instead of `->`: write `{{this.items->length}}`, not `{{this.items.length}}`. Data is only available through `this`: `{{this.name}}`, not `{{name}}`.

#### How is it different from Handlebars, Nunjucks, Eta and LiquidJS?

| | Histone | Handlebars | Nunjucks | Eta | LiquidJS |
|---|---|---|---|---|---|
| Waits for promises | yes | no | only in async filters and tags | with `await` | yes |
| Escapes HTML by default | **no** | yes | yes | yes | no |
| Language | its own, with macros and closures | minimal | close to Jinja2 | JavaScript | Liquid |
| Result | text or data | text | text | text | text |

#### When should I choose something else?

- **Interactive user interface:** use a framework like React or Vue.
- **Templates written by people you don't trust:** templates are not isolated, they can load resources and run forever.
- **You need automatic HTML escaping,** and it's not acceptable to write `->htmlentities` by hand.
- **You need a big community** with ready plugins and answers.

#### Can AI agents write Histone templates?

Yes, but give them the guide: the language looks familiar and works differently. It's in [skills/histone/SKILL.md](skills/histone/SKILL.md), short overview with links is in [llms.txt](https://angrycoding.github.io/histone/llms.txt).

### Upgrading from version 5

Callbacks are replaced with promises:

| Version 5 | Version 6 |
|---|---|
| `template.render(result => { ... }, thisObj)` | `const result = await template.render(thisObj)` |
| `const result = template.render()` | `const result = await template.render()` |
| `template.render((result, state) => { ... })` | `const { value, state } = await template.renderWithState()` |
| `Histone.invoke(value, 'method', result => { ... })` | `const result = await Histone.invoke(value, 'method')` |
| `const result = Histone.invoke(value, 'method')` | `await Histone.invoke(value, 'method')` or `Histone.invokeSync(value, 'method')` |
| `Histone.loadText(uri, result => { ... })`, same for `loadJSON` and `require` | `const result = await Histone.loadText(uri)` |
| `(self, args, scope, ret) => ret(value)` in `Histone.register` | `async (self, args, scope) => value` |
| `ret(value, Histone.V_DIRTY)` | `return new Histone.Result(value, Histone.V_DIRTY)` |
| `Histone.setResourceLoader((uri, ret, props) => ret(text))` | `Histone.setResourceLoader(async (uri, props) => text)` |
| `macro.call(args, scope, ret)` | `const { value, state } = await macro.call(args, scope)` |

* Macro converted to JavaScript function returns a promise.
* Passing a callback the old way is an error, it's not silently ignored.
* Errors thrown by methods and by the resource loader reject the promise returned by `render`.
* `Histone.Array` has no methods `filter`, `some`, `every` and `forEachAsync`, use `getValues` and `getKeys`.

### Upgrading from version 4

* `Histone.Array`, `Histone.Date` and `Histone.Macro` are classes now, use `class MyArray extends Histone.Array` instead of `Histone.Array.apply(this, arguments)`.
* `Histone.M_GET`, `Histone.M_CALL` and `Histone.M_TOJS` are strings, not numbers. Nothing changes if you refer to them by name.
* Default language is `en`, it was `ru`. `Histone.version` returns the real version, it was `dev`.
* Comment - like delimiters `/*{{` and `}}*/` are only recognized by the development version, i. e. when running from the source code.
* Time from 12:00 to 12:59 is formatted as PM, it was AM.
* Responses of `loadText` and `loadJSON` are cached separately for different `method` and `data`.

### Development

```bash
git clone https://github.com/angrycoding/histone.git
cd histone
yarn install
yarn typecheck
yarn build
yarn test
```

Tests run against the bundle, so build it first. To test another bundle or to run a single suite:

```bash
yarn test --histone=path/to/Histone.js
yarn test --suite=test/tests/regressions.js
```

### Custom build

```bash
yarn tsx build/build.ts --lang=./i18n/en.js --defaultLang=en --target=./MyHistone.js
```

* **--lang=_PATH_** - language file to include, can be used several times (see i18n folder for example)
* **--defaultLang=_LANGUAGE_** - language that will be used by default, first one if omitted
* **--target=_PATH_** - path to the target file, Histone.js in the project root if omitted

### Using template engine

When you connect Histone to your project (no matter if it's Node.js® or browser), you'll use it something like this:

```javascript
import Histone from 'histone';
console.info(await Histone('2 x 2 = {{2 * 2}}').render());
```

of course soon or late you'll want to load template from the file, in this case you'll have to set up resource loader which will be responsible for loading templates:

```javascript
import FS from 'fs/promises';
import Histone from 'histone';

Histone.setResourceLoader((uri) => {
    console.info('[ LOADING ]', uri);
    return FS.readFile(uri, 'utf8');
});

console.info(await Histone('{{loadText("test.txt")}}').render());
```

Loader returns contents of the resource or its promise. If the promise is rejected, rendering is rejected with the same error, and the next request for the same resource calls the loader again.

### Returning and passing raw JavaScript values from and to the template

Most of the time you'll use Histone for text generation, but sometimes it's necessary for the template to return some raw JavaScript value, pass **Histone.R_JS** to convert the result from internal Histone data types into JavaScript data types:

```javascript
const result = await Histone('{{return /regexp/ig}}').render(Histone.R_JS);
// Histone RegExp automatically converted into JavaScript RegExp
console.info(result instanceof RegExp);
```

Same way you can pass any previously registered JavaScript object to the template's context:

```javascript
const result = await Histone('{{return this->isRegExp}}').render(/regexp/ig);
// JavaScript RegExp automatically converted into Histone RegExp
// then Histone Boolean automatically converted into JavaScript Boolean
console.info(result, typeof result === 'boolean');
```

This trick works with any data type recognized by Histone, i. e. [Histone.Undefined](docs/api/Histone.Undefined.md) <-> JavaScript undefined, [Histone.Null](docs/api/Histone.Null.md) <-> JavaScript null and so on. [Histone.Array](docs/api/Histone.Array.md) will be converted into JavaScript Array or JavaScript Object, depends on the array contents:

```javascript
// return Array
// JavaScript Array
console.info((await Histone('{{return [1, 2]}}').render(Histone.R_JS)) instanceof Array);

// return Object
// JavaScript Object
console.info((await Histone('{{return [foo: 1, bar: 2]}}').render(Histone.R_JS)) instanceof Object);
```

[Histone.Date](docs/api/Histone.Date.md) will be converted into JavaScript date, and vice versa:

```javascript
// return JavaScript Date
// JavaScript Date
console.info((await Histone('{{return getDate}}').render(Histone.R_JS)) instanceof Date);

// JavaScript Date will be automatically converted into HistoneDate
// true
console.info(await Histone('{{this->isDate}}').render(new Date));
```

[Histone.Macro](docs/api/Histone.Macro.md) will be converted into JavaScript function that returns a promise:

```javascript
// return Function
const result = await Histone('{{return => 2 * 2}}').render(Histone.R_JS);
// JavaScript Function
console.info(result instanceof Function, await result());
```

It doesn't work in the opposite direction: JavaScript function can't be passed as template's context, use [Histone.register](docs/api/Histone.register.md) to call JavaScript from the template.

#### Managing return type produced by render

By default the result keeps its internal Histone data type, you can convert it yourself using [Histone.toJavaScript](docs/api/Histone.toJavaScript.md):

```javascript
let result = await Histone('{{return [1, 2, 3]}}').render();
// true
console.info(result instanceof Histone.Array);
// convert Histone.Array into JavaScript Array
result = Histone.toJavaScript(result);
// true
console.info(result instanceof Array);
```

or you can specify return type explicitly:

```javascript
const result = await Histone('{{return [1, 2, 3]}}').render(Histone.R_JS);
// true
console.info(result instanceof Array);
```

Sometimes it's required to have string as a result of template rendering (for example you use rendering result as a server response in the web - application), obviously you can check and convert result yourself:

```javascript
let result = await Histone('{{return [1, 2, 3]}}').render();
// check and convert result if it's not a string
if (typeof result !== 'string') result = Histone.toString(result);
// ...
```

or you can specify explicit stringification:

```javascript
const result = await Histone('{{return [1, 2, 3]}}').render(Histone.R_STRING);
// string
console.info(typeof result);
```

### Extending template runtime

You can assign new methods (or overwrite existing ones) to any of the Histone built - in data types, using [Histone.register](docs/api/Histone.register.md) method:

```javascript
Histone.register(PROTOTYPE, MEMBER_NAME, MEMBER_VALUE);
```

Where PROTOTYPE is one of the following:

* [Histone.Base.prototype](docs/api/Histone.Base.md) - base data type for any Histone value
* [Histone.Undefined.prototype](docs/api/Histone.Undefined.md) - Undefined data type
* [Histone.Null.prototype](docs/api/Histone.Null.md) - Null data type
* [Histone.Boolean.prototype](docs/api/Histone.Boolean.md) - Boolean data type (in fact JavaScript Boolean)
* [Histone.Number.prototype](docs/api/Histone.Number.md) - Number data type (in fact JavaScript Number)
* [Histone.String.prototype](docs/api/Histone.String.md) - String data type (in fact JavaScript String)
* [Histone.RegExp.prototype](docs/api/Histone.RegExp.md) - RegExp data type (in fact JavaScript RegExp)
* [Histone.Array.prototype](docs/api/Histone.Array.md) - Array data type
* [Histone.Date.prototype](docs/api/Histone.Date.md) - Date data type
* [Histone.Macro.prototype](docs/api/Histone.Macro.md) - Macro data type
* [Histone.Global.prototype](docs/api/Histone.Global.md) - Global object

Here are couple of simple examples that will give you some understading:

```javascript
import Histone from 'histone';

// create global method
Histone.register(Histone.Global.prototype, 'hello', (self, args) => {
    return 'Hello ' + args[0] + '!';
});

// test our brand new method
console.info(await Histone('{{hello("world")}}').render());
```

Same thing goes for any other valid Histone data type, i. e. you can introduce new methods for Strings, Numbers, Arrays and so on, the idea is that if you miss something you just add it yourself:

```javascript
import Histone from 'histone';

// create global method
Histone.register(Histone.String.prototype, 'doSomethingWeird', (self) => {
    return self.split('').sort().join('');
});

// test our brand new method
console.info(await Histone('{{"bla-bla"->doSomethingWeird}}').render());
```

Third argument to [Histone.register](docs/api/Histone.register.md) not necessary should be a function, it can be anything recognized by Histone, automatic conversion will be applied if needed:

```javascript
import Histone from 'histone';

// method that returns string
Histone.register(Histone.Global.prototype, 'myStringMethod', 'myStringValue');

// method that returns array, JavaScript array will be automatically converted into HistoneArray
Histone.register(Histone.Global.prototype, 'myArrayMethod', [1, 2, 3]);

// test it
// myStringValue
console.info(await Histone('{{myStringMethod}}').render());

// test it
// [1,2,3]
console.info(await Histone('{{myArrayMethod->toJSON}}').render());
```

#### Returning self value

In some situations it's required for the method to return the value itself, usually you would solve it somewhat like this:

```javascript
import Histone from 'histone';
// register String method which returns string itself
Histone.register(Histone.String.prototype, 'getSelf', (self) => {
    return self;
});
// myString
console.info(await Histone.invoke('myString', 'getSelf'));
```

This looks a bit stupid to create a whole function which does nothing but returning it's first argument. If you care about such things, use [Histone.R_SELF](docs/api/Histone.register.md#using-histoner_self-to-specify-that-method-returns-the-value-itself) instead of function in such situations:

```javascript
import Histone from 'histone';
// register String method which returns string itself
Histone.register(Histone.String.prototype, 'getSelf', Histone.R_SELF);
// myString
console.info(await Histone.invoke('myString', 'getSelf'));
```

#### Handling arguments

Arguments to the called method are passed as an array in the second argument:

```javascript
import Histone from 'histone';

// create global method
Histone.register(Histone.Global.prototype, 'getArgsCount', (self, args) => {
    return args.length;
});

// test it
// 3
console.info(await Histone('{{getArgsCount(1, 2, 3)}}').render());
```

#### Asynchronous methods

Method handler can be an async function, or any function that returns a promise:

```javascript
import Histone from 'histone';

// method that waits 1 second and returns string
Histone.register(Histone.Global.prototype, 'myDelay', async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return 'WAITED 1000ms';
});

// WAITED 1000ms
console.info(await Histone('{{myDelay}}').render());
```

If the handler throws an error or its promise is rejected, rendering is rejected with the same error. Conversion methods (toString, toJSON, toBoolean, toNumber and Histone.M_TOJS) are the exception: they must return the value itself, not a promise.

#### Introducing new data types

Native JavaScript classes can also be easily introduced to Histone, let's create a wrapper for JavaScript Date object:

```javascript
import Histone from 'histone';

// create global method which returns Date instance
Histone.register(Histone.Global.prototype, 'getMyDate', () => {
    return new Date;
});

// we have to register at least one method for the Date.prototype, so Histone can recognize it
Histone.register(Date.prototype, 'toString', (self) => {
    // self refers to the Date instance here
    return self.toString();
});

// test our Date wrapper
console.info(await Histone('now is {{getMyDate}}').render());
```

#### Returning values from the templates

Once we've registered the type, we can return it from the template:

```javascript
import Histone from 'histone';

// create global method which returns Date instance
Histone.register(Histone.Global.prototype, 'getMyDate', () => {
    return new Date;
});

// we have to register at least one method for the Date.prototype, so Histone can recognize it
Histone.register(Date.prototype, 'toString', (self) => {
    // self refers to the Date instance here
    return self.toString();
});

// test our Date wrapper
const result = await Histone('{{return getMyDate}}').render();
console.info(result instanceof Date);
```

#### Handling internal Histone data types

Note that when you extending Histone, your method handlers will have to deal with internal Histone data types, not their JavaScript equivalents:

```javascript
import Histone from 'histone';

// create global method which returns true if it's argument is an array
Histone.register(Histone.Global.prototype, 'myIsArray', (self, args) => {
    // note that first argument here is not JavaScript Array
    return (args[0] instanceof Histone.Array);
});

// true
console.info(await Histone('{{myIsArray([1, 2, 3])}}').render());
```

If you don't care about internal Histone type, you can easily convert the value you receive in your method handler into native JavaScript value:

```javascript
import Histone from 'histone';

// create global method which returns true if it's argument is an array
Histone.register(Histone.Global.prototype, 'myIsArray', (self, args) => {
    var arg = Histone.toJavaScript(args[0]);
    // note that first argument here is not JavaScript Array
    return (arg instanceof Array);
});

// true
console.info(await Histone('{{myIsArray([1, 2, 3])}}').render());
```

Second possibility is to explicitly specify desired argument type when registering method:

```javascript
import Histone from 'histone';

// create global method which returns true if it's argument is a JavaScript Date
Histone.register(Histone.Global.prototype, 'myIsDate', (self, args) => {
    return (args[0] instanceof Date);
}, Histone.R_JS);

// passing JavaScript Date, result = true
console.info(await Histone.invoke(Histone.global, 'myIsDate', new Date));
// passing Histone Date, result = true
console.info(await Histone.invoke(Histone.global, 'myIsDate', new Histone.Date));
```

Most of Histone data types are simple references to the JavaScript data types, however it's recommended to use Histone.Type instead of it's JavaScript equivalent in order to be compatible with the future releases:

```javascript
import Histone from 'histone';

// create global method which returns true if it's argument is a RegExp
Histone.register(Histone.Global.prototype, 'myIsRegExp', (self, args) => {
    // this will be true, however it's recommended to use Histone.RegExp instead
    return (args[0] instanceof RegExp);
});

// true
console.info(await Histone('{{myIsRegExp(/regexp/)}}').render());
```

#### Calling Histone macros

Sometimes you need to pass Histone macro to your custom method, then call it based on some condition:

```javascript
import Histone from 'histone';

Histone.register(Histone.Global.prototype, 'myMethod', (self, args, scope) => {
    const macro = args[0];
    if (macro instanceof Histone.Macro)
        return macro.call([1, 2, 3], scope);
});

// [1,2,3]
console.info(await Histone('{{myMethod(=> self.arguments->toJSON)}}').render());
```

Macro.call returns a promise of the object with two properties: value and state, so use `(await macro.call(...)).value` to get the value. Always pass the scope, it's used to limit the depth of recursion.

#### Extending Histone data types

You can extend Histone data types and provide your own version of Array, Macro and so on, note that this won't work for the things like String, Number, RegExp and so on, because most of the current JavaScript engines won't allow you to extend native JavaScript objects, but this might change in the future, so for now it will really work only for Arrays and Macros:

```javascript
import Histone from 'histone';

// create our version of Array
class MyArray extends Histone.Array {
    test() { return 'MyArray.prototype.test'; }
}

// define some method for our version of Array, otherwise Histone won't recognize it
Histone.register(MyArray.prototype, 'test', (self) => {
    // call method test on MyArray instance
    return self.test();
});

// register global method wich will return MyArray instance
Histone.register(Histone.Global.prototype, 'getMyArray', (self) => {
    return new MyArray;
});

// test it
// MyArray.prototype.test
console.info(await Histone('{{getMyArray->test}}').render());
```

### Converting internal Histone data types into native JavaScript data types

When you're extending Histone and writing custom method handlers, you have to deal with internal Histone data types, however sometimes you don't need it and instead of working with internals, you prefer to convert them into JavaScript values, in this case there are couple of methods that you might find useful:

* [Histone.toJavaScript](docs/api/Histone.toJavaScript.md) - converts Histone value into a JavaScript value if converter is registered (see [Histone.M_TOJS](docs/api/Histone.toJavaScript.md#register-custom-histonem_tojs-virtual-method))
* [Histone.toBoolean](docs/api/Histone.toBoolean.md) - converts Histone value into a JavaScript Boolean
* [Histone.toString](docs/api/Histone.toString.md) - converts Histone value into a JavaScript String
* [Histone.toNumber](docs/api/Histone.toNumber.md) - converts Histone value into a JavaScript Number
* [Histone.toJSON](docs/api/Histone.toJSON.md) - converts Histone value into a JSON String

```javascript
import Histone from 'histone';

// register global method to test conversion utils
Histone.register(Histone.Global.prototype, 'myIsArray', (self, args) => {
    // JavaScript Array
    console.info('toJavaScript', Histone.toJavaScript(args[0]));
    // true
    console.info('toBoolean', Histone.toBoolean(args[0]));
    // 1 2 3
    console.info('toString', Histone.toString(args[0]));
    // [1,2,3]
    console.info('toJSON', Histone.toJSON(args[0]));
    // 1
    console.info('toNumber', Histone.toNumber(true));
});

const result = await Histone('{{myIsArray([1, 2, 3])}}').render();
// ...
```

### Calling Histone methods internally

Sometimes it's necessary to perform method call internally (for example in the method handler when extending the engine), in this case you can use [Histone.invoke](docs/api/Histone.invoke.md) method:

```javascript
import Histone from 'histone';

Histone.register(Histone.Global.prototype, 'myMethod', async (self, args, scope) => {
    // value, member, arguments, scope
    console.info((await Histone.invoke('string', 'split', scope)) instanceof Histone.Array);
});

const result = await Histone('{{myMethod}}').render();
// ...
```

Btw this can be done even without templates, rendering and so on, check it out:

```javascript
import Histone from 'histone';
// same as {{"string"->split}} in Histone template
console.info(await Histone.invoke('string', 'split'));
```

Arguments will be converted into Histone data types automatically:

```javascript
import Histone from 'histone';
// JavaScript Array will be converted into HistoneArray automatically
// result will be "1.2.3.4"
console.info(await Histone.invoke([1, 2, 3, 4], 'join', '.'));
```

Calling methods of the Histone's Global object is also as simple as this:

```javascript
import Histone from 'histone';
// Histone.global holds instance of Histone.Global.prototype
// 1
console.info(await Histone.invoke(Histone.global, 'getMin', [1, 2, 3, 4]));
// 4
console.info(await Histone.invoke(Histone.global, 'getMax', [1, 2, 3, 4]));
```

[Histone.invoke](docs/api/Histone.invoke.md) always returns a promise, no matter if the method is asynchronous or not. When you can't wait, use [Histone.invokeSync](docs/api/Histone.invokeSync.md): it returns the result itself, but throws an error if the method is asynchronous (for example `map`, `sort`, `loadText` or `wait`):

```javascript
import Histone from 'histone';
// always works
console.info(await Histone.invoke([1, 2, 3, 4], 'join', '.'));
// works because Array->join is synchronous
console.info(Histone.invokeSync([1, 2, 3, 4], 'join', '.'));
```

See the list of [built-in methods](docs/language/Built-in-methods.md).

#### Handling return data types

By default, [Histone.invoke](docs/api/Histone.invoke.md) returns value represented as Histone data type, in most situations it's ok, but sometimes it's better to work with JavaScript data types, if that so, you have two possible solutions. First one is to convert the value returned by [Histone.invoke](docs/api/Histone.invoke.md) using [Histone.toJavaScript](docs/api/Histone.toJavaScript.md):

```javascript
import Histone from 'histone';
const result = await Histone.invoke('string', 'split');
// Histone data type
console.info(result);
// JavaScript data type
console.info(Histone.toJavaScript(result));
```

To make it even shorter, here comes the second variant, specify return type explicitly:

```javascript
import Histone from 'histone';
// JavaScript data type
console.info(await Histone.invoke('string', 'split', Histone.R_JS));
```

#### Calling method on prototypes

In some situations, when you're using native JavaScript prototype inheritance, you might need to be able to call method on the parent class / prototype (call super). For example, you've extended [Histone.Array](docs/api/Histone.Array.md) in order to make your own Array with blackjack and hookers:

```javascript
import Histone from 'histone';

// create our version of Array
class MyArray extends Histone.Array { }

// "override" Histone.Array->toString method with own implementation
Histone.register(MyArray.prototype, 'toString', (self) => {
    // hide the secret
    return '(SECRET_CONTENT)';
});
```

Now you want to call [Histone.Array](docs/api/Histone.Array.md)->toString, in order to do that simply pass JavaScript - array, that consists of prototype and method name into [Histone.invoke](docs/api/Histone.invoke.md), or into [Histone.invokeSync](docs/api/Histone.invokeSync.md) in this case, because toString can't be asynchronous:

```javascript
class MyArray extends Histone.Array { }

// "override" Histone.Array->toString method with own implementation
Histone.register(MyArray.prototype, 'toString', (self, args) => {
    // check if password valid
    if (args[0] === 'password') {
       // call original method
       return Histone.invokeSync(self, [Histone.Array.prototype, 'toString']);
    }
    // go away
    return '(SECRET_CONTENT)';
});

// define Global method that will return instance of MyArray
Histone.register(Histone.Global.prototype, 'getMyArray', (self, args) => {
    var result = new MyArray;
    result.set('very');
    result.set('secret');
    result.set('content');
    return result;
});

// (SECRET_CONTENT)
console.info(await Histone('{{getMyArray->toString}}').render());
// very secret content
console.info(await Histone('{{getMyArray->toString("password")}}').render());
```

### Magic methods

Second argument to [Histone.register](docs/api/Histone.register.md) most of the time represents name of the registered method as a string, however there are some MAGIC methods that is used in special cases:

* [Histone.M_GET](docs/api/Histone.register.md#using-histonem_get-to-specify-property-getter) - called in case of attempt to read value's property, acts as property getter
* [Histone.M_CALL](docs/api/Histone.register.md#using-histonem_call-to-specify-call-handler) - called in case of attempt to call value as a method
* [Histone.M_TOJS](docs/api/Histone.register.md#using-histonem_tojs-to-specify-tojavascript-convertor) - called when conversion to native JavaScript value is required

```javascript
import Histone from 'histone';

class MyObject {
    internalObj = {
       foo: 'bar',
       bar: 'foo'
    };
}

// register property getter
Histone.register(MyObject.prototype, Histone.M_GET, (self, args) => {
    return self.internalObj[args[0]];
});

// register call handler
Histone.register(MyObject.prototype, Histone.M_CALL, (self, args) => {
    return 'MyObject instance called as method!';
});

// register convertor to native JavaScript value
Histone.register(MyObject.prototype, Histone.M_TOJS, (self, args) => {
    return 'NATIVE_JS_VALUE';
});

// register method that returns MyObject instance
Histone.register(Histone.Global.prototype, 'getMyObject', (self, args) => {
    return new MyObject;
});

// bar
console.info(await Histone('{{getMyObject.foo}}').render());

// MyObject instance called as method!
console.info(await Histone('{{getMyObject()()}}').render());

// NATIVE_JS_VALUE
console.info(await Histone('{{return getMyObject}}').render(Histone.R_JS));
```

### Converting templates into AST representation

Template source code is good when you're developing your project, but once you go in production, parsing templates from source code is unnecessary overhead, so before uploading production version of you project, you'll want to convert all your templates into intermediate AST form, which won't require parser and will allow templates to be executed way more faster. In this case you use [getAST](docs/api/Template.getAST.md) method wich will return AST tree for the specified template source code:

```javascript
import Histone from 'histone';
const templateAST = Histone('10 x 2 = {{10 * 2}}').getAST();
```

There are plenty of useful Node.js® modules, so you can figure out yourself how to process project's file set and convert all found ".tpl" files into AST representation using code snippet provided above.

### Managing internal Histone cache

Results of call to Histone require, loadText, loadJSON method are cached by default, which means that the second call with the same argument will give you the same result as it was for the first time. It's good in the production (where nobody changes your templates), but it becomes a real problem in developement environment where template files are changed pretty frequent, so if you don't want to restart your server after each change in the template file you'll have to clear internal Histone cache on every change. In case if you don't want Histone to cache anything at all, simply turn off the cache before doing anything else:

```javascript
Histone.setCache(false);
```

But in combination with great [chokidar](https://github.com/paulmillr/chokidar) module and [Histone.clearCache](docs/api/Histone.clearCache.md), you can solve it more cleaver way:

```javascript
// watch for changes in tpl files
chokidar.watch('**/*.tpl', {
    cwd: import.meta.dirname,
    ignoreInitial: true
})
// clear Histone cache on change
.on('all', Histone.clearCache);
```

### Performing network operations

Sometimes you need to load text - file, JSON - file or template in your JavaScript code the way you're doing in the template. Of course you can use [Histone.invoke](docs/api/Histone.invoke.md) to do that, but there is more convenient ways of doing that: [Histone.loadText](docs/api/Histone.loadText.md), [Histone.loadJSON](docs/api/Histone.loadJSON.md) and [Histone.require](docs/api/Histone.require.md). All of this methods are behaving exactly as they were called from the template or using [Histone.invoke](docs/api/Histone.invoke.md), it means that network request goes through the resource loader set by [Histone.setResourceLoader](docs/api/Histone.setResourceLoader.md) and internal caching mechanism.

```javascript
// load text file using template
console.info(await Histone('{{return loadText("file.txt")}}').render());

// load text file using Histone.invoke
console.info(await Histone.invoke(Histone.global, 'loadText', 'file.txt'));

// load text file using Histone.loadText
console.info(await Histone.loadText('file.txt'));
```

When loading JSON - file, using [Histone.loadJSON](docs/api/Histone.loadJSON.md) it's important to realize that result will always be converted into Histone data type:

```javascript
// load JSON file using Histone.loadJSON
// result might be Histone or JavaScript value
console.info(await Histone.loadJSON('test.json'));
```

You can explicitly specify **Histone.R_JS** as desired result type:

```javascript
// load JSON file using Histone.loadJSON
// result always JavaScript value
console.info(await Histone.loadJSON('test.json', Histone.R_JS));
```

Same goes for require:

```javascript
// load and process template using Histone.require
// result might be Histone or JavaScript value
console.info(await Histone.require('test.tpl'));
```

If you explicitly specify **Histone.R_JS** as desired result type, then returned result will be converted into corresponding JavaScript value:

```javascript
// load and process template using Histone.require
// result always JavaScript value
console.info(await Histone.require('test.tpl', Histone.R_JS));
```

If you need string, set **Histone.R_STRING** as desired result type:

```javascript
// load and process template using Histone.require
// result always string
console.info(await Histone.require('test.tpl', Histone.R_STRING));
```

### Support the project

If Histone is useful to you, a star helps other people find it. You can also [sponsor me on GitHub](https://github.com/sponsors/angrycoding) ❤️ or donate in crypto:

| Coin     | Network           | Address                                            |
| -------- | ----------------- | -------------------------------------------------- |
| **BTC**  | Bitcoin           | `bc1q9yqu9c3txnsc7jm485lpyn5a4fmjwz7p4ay8s8`       |
| **ETH**  | Ethereum          | `0xdaA3D5D388A0E92FfaA76B72597F33e9D38E5783`       |
| **USDT** | Ethereum (ERC-20) | `0xdaA3D5D388A0E92FfaA76B72597F33e9D38E5783`       |
| **USDT** | TON               | `UQDQR5ZmeVGIUFZB0KB3BXJMso9G4ffAJt0zylQegt4F-cC1` |

> ⚠️ Send each coin **only on the network listed**, or the funds may be lost. Please don't send NFTs.
