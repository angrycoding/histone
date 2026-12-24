# Histone.String

Used as internal Histone data type, representing strings. In fact it's just an alias for JavaScript's String.prototype.constructor, despite that preferred way to use it is through Histone.String. Used to add / modify virtual methods for Histone strings.

### Basic example

```javascript
Histone.register(Histone.String.prototype, 'hello', 'world');
// world
console.info(await Histone.invoke('string', 'hello'));
// world
console.info(await Histone('{{"string"->hello}}').render());
// true
console.info(Histone.String === String);
```
