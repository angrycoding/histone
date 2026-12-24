# Histone.Boolean

Used as internal Histone data type, representing booleans. In fact it's just an alias for JavaScript's Boolean.prototype.constructor, despite that preferred way to use it is through Histone.Boolean. Used to add / modify virtual methods for Histone booleans.

### Basic example

```javascript
Histone.register(Histone.Boolean.prototype, 'hello', 'world');
// world
console.info(await Histone.invoke(true, 'hello'));
// world
console.info(await Histone('{{false->hello}}').render());
// true
console.info(Histone.Boolean === Boolean);
```
