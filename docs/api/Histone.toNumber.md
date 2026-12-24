# Histone.toNumber

Calls previously registered virtual toNumber method on the value's type. This method is synchronous, i. e. it's not required to pass a callback function to process it's result. Provides more convenient way of calling virtual toNumber method, rather than using [Histone.invoke](Histone.invoke.md).

```javascript
Histone.toNumber([value]);
```

### Parameters

- **value**<br> Value which is going to be converted to JavaScript Number. Optional, if omitted set to undefined.

### Return value

Returns JavaScript Number, if virtual method toNumber is registered for the value's type and the result of it's call is JavaScript Number, otherwise returns undefined.

### Basic example

```javascript
// 1
console.info(Histone.toNumber(true));
// 0
console.info(Histone.toNumber(false));
```

### Calling toNumber on the value, that is not specifying such method

```javascript
// undefined
console.info(typeof Histone.toNumber([1, 2, 3]));
```

### Register custom toNumber virtual method

```javascript
// register toNumber, which does return JavaScript Number
Histone.register(Histone.Array.prototype, 'toNumber', 42);
// 42
console.info(Histone.toNumber([1, 2, 3, 4]));
// register toNumber, which does not return JavaScript Number
Histone.register(Histone.Array.prototype, 'toNumber', 'bla');
// undefined
console.info(typeof Histone.toNumber([1, 2, 3, 4]));
```

### Calling toNumber using Histone.invoke

```javascript
// 123
console.info(Histone.invoke('123', 'toNumber'));
```
