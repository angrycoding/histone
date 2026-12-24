# Histone.Undefined

Used as internal Histone data type, representing undefined value. Since there is no such thing as undefined.prototype in JavaScript, provides fake prototype to be used same way as other prototype objects ([Histone.String](Histone.String.md), [Histone.Array](Histone.Array.md) and so on). In fact it's just an empty class. Used to add / modify virtual methods for Histone undefined value.

```javascript
new Histone.Undefined();
```

### Parameters

Constructor takes no parameters.

### Return value

Instance of Histone.Undefined

### Basic example

```javascript
Histone.register(Histone.Undefined.prototype, 'hello', 'world');
// world
console.info(await Histone.invoke(undefined, 'hello'));
// world
console.info(await Histone('{{undefined->hello}}').render());
```
