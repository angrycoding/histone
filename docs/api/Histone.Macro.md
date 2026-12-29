# Histone.Macro

Used as internal Histone data type, representing macros. Used to add / modify virtual methods for Histone macros, and to call macros from JavaScript.

There is no need to create instances yourself: macros come from the templates. JavaScript functions are not converted into macros, use [Histone.register](Histone.register.md) to call them from the template. Constructor is only useful with `instanceof`.

### Methods

- **call(args[, scope])** - calls the macro with the array of arguments, returns a promise of `{ value, state }`. Pass `scope` when you call the macro from the method handler. See [Template.renderWithState](Template.renderWithState.md) for description of the state.
- **bind(args)** - returns a copy of the macro with predefined first arguments, specified as an array.
- **clone()** - returns a copy of the macro.

### Call a macro from JavaScript

```javascript
const sum = await Histone('{{return (a, b) => a + b}}').render();
// true
console.info(sum instanceof Histone.Macro);
// 3
console.info((await sum.call([1, 2])).value);
// 7
console.info((await sum.bind([5]).call([2])).value);
```

### Get a macro as JavaScript function

Function returns a promise:

```javascript
const sum = await Histone('{{return (a, b) => a + b}}').render(Histone.R_JS);
// 3
console.info(await sum(1, 2));
```

### Add a method for macros

```javascript
// calls the macro twice, the second time with the result of the first call
Histone.register(Histone.Macro.prototype, 'twice', async (self, args, scope) => {
    const { value } = await self.call(args, scope);
    return (await self.call([value], scope)).value;
});
// 18
console.info(await Histone('{{(x => x * 3)->twice(2)}}').render());
```
