# Histone.toString

Calls previously registered virtual toString method on the value's type. This method is synchronous, i. e. it's not required to pass a callback function to process it's result. Provides more convenient way of calling virtual toString method, rather than using [Histone.invoke](Histone.invoke.md).

```javascript
Histone.toString([value]);
```

### Parameters

- **value**<br> Value which is going to be converted to JavaScript String. Optional, if omitted set to undefined.

### Return value

Always returns JavaScript String, returned by Type->toString virtual method call.

### Basic example

```javascript
// 1 2 3 4
console.info(Histone.toString([1, 2, 3, 4]));
```

### Register custom toString virtual method

```javascript
Histone.register(Histone.Array.prototype, 'toString', 'ARRAY_AS_STRING');
// ARRAY_AS_STRING
console.info(Histone.toString([1, 2, 3, 4]));
```

### Calling toString using Histone.invoke

```javascript
// 1 2 3 4
console.info(Histone.invoke([1, 2, 3, 4], 'toString'));
```
