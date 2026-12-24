# Histone.Global

Used as internal Histone data type, representing global object, extends [Histone.Array](Histone.Array.md). Used to add / modify virtual methods on Histone's global object.

```javascript
new Histone.Global();
```

### Parameters

Constructor takes no parameters.

### Return value

Instance of Histone.Global

### Basic example

```javascript
Histone.register(Histone.Global.prototype, 'hello', 'world');
// world
console.info(await Histone.invoke(Histone.global, 'hello'));
// world
console.info(await Histone('{{global->hello}}').render());
// world
console.info(await Histone('{{hello}}').render());
// true
console.info(Histone.global instanceof Histone.Global);
// true
console.info(Histone.global instanceof Histone.Array);
```
