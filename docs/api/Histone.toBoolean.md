# Histone.toBoolean

Calls previously registered virtual toBoolean method on the value's type. This method is synchronous, i. e. it's not required to pass a callback function to process it's result. Provides more convenient way of calling virtual toBoolean method, rather than using [Histone.invoke](Histone.invoke.md).

```javascript
Histone.toBoolean([value]);
```

### Parameters

- **value**<br> Value which is going to be converted to JavaScript Boolean. Optional, if omitted set to undefined.

### Return value

Always returns JavaScript Boolean, returned by Type->toBoolean virtual method call.

### Basic example

```javascript
// true
console.info(Histone.toBoolean([1, 2, 3, 4]));
```

### Register custom toBoolean virtual method

```javascript
Histone.register(Histone.Array.prototype, 'toBoolean', false);
// false
console.info(Histone.toBoolean([1, 2, 3, 4]));
```

### Calling toBoolean using Histone.invoke

```javascript
// true
console.info(Histone.invoke([1, 2, 3, 4], 'toBoolean'));
```
