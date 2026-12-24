# Histone.RegExp

Used as internal Histone data type, representing regular expressions. In fact it's just an alias for JavaScript's RegExp.prototype.constructor, despite that preferred way to use it is through Histone.RegExp. Used to add / modify virtual methods for Histone regular expressions.

### Basic example

```javascript
Histone.register(Histone.RegExp.prototype, 'hello', 'world');
// world
console.info(await Histone.invoke(/regexp/, 'hello'));
// world
console.info(await Histone('{{/regexp/->hello}}').render());
// true
console.info(Histone.RegExp === RegExp);
```
