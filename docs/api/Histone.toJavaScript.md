# Histone.toJavaScript

Calls previously registered virtual [Histone.M_TOJS](Histone.register.md#using-histonem_tojs-to-specify-tojavascript-convertor) magic method on the value's type. This method is synchronous, i. e. it's not required to pass a callback function to process it's result. Provides more convenient way of calling virtual [Histone.M_TOJS](Histone.invoke.md#using-histonem_tojs-to-invoke-tojavascript-convertor) magic method, rather than using [Histone.invoke](Histone.invoke.md).

```javascript
Histone.toJavaScript([value]);
```

### Parameters

- **value**<br> Value which is going to be converted to JavaScript value. Optional, if omitted set to undefined.

### Return value

Returns JavaScript value, returned by calling [Histone.invoke](Histone.invoke.md)(value, [Histone.M_TOJS](Histone.invoke.md#using-histonem_tojs-to-invoke-tojavascript-convertor)) on the provided argument.

### Basic example

```javascript
// true
console.info(Histone.toJavaScript(new Histone.Array) instanceof Array);
```

### Register custom Histone.M_TOJS virtual method

```javascript
Histone.register(Histone.Array.prototype, Histone.M_TOJS, 'ARRAY_AS_JS');
// ARRAY_AS_JS
console.info(Histone.toJavaScript(new Histone.Array));
```

### Calling Histone.M_TOJS using Histone.invoke

```javascript
Histone.register(Histone.Array.prototype, Histone.M_TOJS, 'ARRAY_AS_JS');
// ARRAY_AS_JS
console.info(Histone.invoke([1, 2, 3, 4], Histone.M_TOJS));
```
