# Histone.invokeSync

Same as [Histone.invoke](Histone.invoke.md), but returns the result itself, not a promise.

```javascript
Histone.invokeSync(self, methodName[, args][, scope][, resultType]);
```

### Parameters

Same as [Histone.invoke](Histone.invoke.md#parameters) has.

### Return value

Returns result of the method. If the method is asynchronous (for example `map`, `sort`, `loadText` or `wait`), throws an error.

### Basic example

```javascript
// 1-2-3
console.info(Histone.invokeSync([1, 2, 3], 'join', '-'));
```

### Calling original method from the toString handler

Conversion methods can't be asynchronous, so that's the only way to call the original one:

```javascript
class MyArray extends Histone.Array { }
Histone.register(MyArray.prototype, 'toString', (self) => {
    return '[' + Histone.invokeSync(self, [Histone.Array.prototype, 'toString']) + ']';
});
const array = new MyArray;
array.set('foo');
// [foo]
console.info(await Histone('{{this}}').render(array));
```
