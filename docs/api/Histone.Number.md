# Histone.Number

Used as internal Histone data type, representing numbers. In fact it's just an alias for JavaScript's Number.prototype.constructor, despite that preferred way to use it is through Histone.Number. Used to add / modify virtual methods for Histone numbers.

### Basic example

```javascript
Histone.register(Histone.Number.prototype, 'hello', 'world');
// world
console.info(await Histone.invoke(10, 'hello'));
// world
console.info(await Histone('{{10->hello}}').render());
// true
console.info(Histone.Number === Number);
```
