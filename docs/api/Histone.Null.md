# Histone.Null

Used as internal Histone data type, representing null value. Since there is no such thing as null.prototype in JavaScript, provides fake prototype to be used same way as other prototype objects ([Histone.String](Histone.String.md), [Histone.Array](Histone.Array.md) and so on). In fact it's just an empty class. Used to add / modify virtual methods for Histone null value.

```javascript
new Histone.Null();
```

### Parameters

Constructor takes no parameters.

### Return value

Instance of Histone.Null

### Basic example

```javascript
Histone.register(Histone.Null.prototype, 'hello', 'world');
// world
console.info(await Histone.invoke(null, 'hello'));
// world
console.info(await Histone('{{null->hello}}').render());
```
