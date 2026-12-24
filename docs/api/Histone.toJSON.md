# Histone.toJSON

Calls previously registered virtual toJSON method on the value's type. This method is synchronous, i. e. it's not required to pass a callback function to process it's result. Provides more convenient way of calling virtual toJSON method, rather than using [Histone.invoke](Histone.invoke.md).

```javascript
Histone.toJSON([value]);
```

### Parameters

- **value**<br> Value which is going to be converted to JSON String. Optional, if omitted set to undefined.

### Return value

Always returns JSON String representing the value specified by the argument, returned by Type->toJSON virtual method call.

### Basic example

```javascript
// [1,2,3,4]
console.info(Histone.toJSON([1, 2, 3, 4]));
```

### Calling toJSON on the value, that is not specifying such method

```javascript
// there is no Undefined data type in JSON, so return the closest one - null
console.info(Histone.toJSON(undefined));
```

### Register custom toJSON virtual method

```javascript
// note that toJSON must return value's JSON representation, not just a String
Histone.register(Histone.Array.prototype, 'toJSON', '["CONTENTS"]');
// ["CONTENTS"]
console.info(Histone.toJSON([1, 2, 3, 4]));
```

### Calling toJSON using Histone.invoke

```javascript
// {"foo":"bar"}
console.info(Histone.invoke({foo: 'bar'}, 'toJSON'));
```
