# Histone.invoke

Calls previously registered (by [Histone.register](Histone.register.md)) virtual method and returns the result of it's invocation.

```javascript
Histone.invoke(self, methodName[, args][, scope][, resultType]);
```

### Parameters

- **self**<br> The value of self, provided for the call to methodName. This value will automatically be converted into corresponding Histone data type if necessary, so any previously registered value can be specified here.
- **methodName**<br> The name of the method to be called, specified as JavaScript String, Array (in case of calling method on the prototype, i.e. "super call") or magic method id: [Histone.M_GET](#using-histonem_get-to-invoke-property-getter), [Histone.M_CALL](#using-histonem_call-to-invoke-call-handler) or [Histone.M_TOJS](#using-histonem_tojs-to-invoke-tojavascript-convertor).
- **args**<br> Array of arguments or a single argument, to be used to call desired method. This parameter is optional and can be omitted.
- **scope**<br> Scope received by the method handler, pass it when calling one method from another. This parameter is optional and can be omitted.
- **resultType**<br> Desired result type, can be set to Histone.R_JS (result will always be converted to JavaScript), defaults to Histone.R_HISTONE. This parameter is optional and can be omitted.

### Return value

Returns promise of the result, result type depends on resultType argument (JavaScript or Histone). Promise is rejected if the method throws an error. Use [Histone.invokeSync](Histone.invokeSync.md) if you can't wait for the promise.

### Basic example

```javascript
// calling Histone.Array->join with no arguments, result = 123
console.info(await Histone.invoke([1, 2, 3], 'join'));
// calling Histone.String->split, result = Histone.Array
console.info(await Histone.invoke('string', 'split'));
```

### Using Histone.M_GET to invoke property getter

```javascript
// t
console.info(await Histone.invoke('string', Histone.M_GET, 1));
```

### Using Histone.M_CALL to invoke call handler

```javascript
// register call handler for a String
Histone.register(Histone.String.prototype, Histone.M_CALL, 'CALL_RESULT');
// CALL_RESULT
console.info(await Histone.invoke('string', Histone.M_CALL));
```

### Using Histone.M_TOJS to invoke toJavaScript convertor

```javascript
// register custom toJavaScript convertor
Histone.register(Histone.Array.prototype, Histone.M_TOJS, 'AS_JS');
// AS_JS
console.info(await Histone.invoke(new Histone.Array, Histone.M_TOJS));
```

### Calling method on prototypes

```javascript
// 1.2.3.4
console.info(await Histone.invoke([1, 2, 3, 4], [Histone.Array.prototype, 'join'], '.'));
```

### Passing arguments

```javascript
// pass single argument, result = 1-2-3-4
console.info(await Histone.invoke([1, 2, 3, 4], 'join', '-'));
// pass single argument in the array, result = 1.2.3.4
console.info(await Histone.invoke([1, 2, 3, 4], 'join', ['.']));
// pass two and more arguments, result = 3
console.info(await Histone.invoke(Histone.global, 'getMin', [10, 20, 3, 30]));
```

### Calling asynchronous methods

```javascript
// register method that returns first argument after 1 second delay
Histone.register(Histone.Global.prototype, 'waitAndReturn', async (self, args) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return args[0];
});

// invoke our asynchronous method
// FOO
console.info(await Histone.invoke(Histone.global, 'waitAndReturn', 'FOO'));
```

### Using Histone.R_JS and Histone.R_HISTONE to specify desired return type

```javascript
// true
console.info(await Histone.invoke('string', 'split') instanceof Histone.Array);
// true
console.info(await Histone.invoke('string', 'split', Histone.R_HISTONE) instanceof Histone.Array);
// true
console.info(await Histone.invoke('string', 'split', Histone.R_JS) instanceof Array);
```

### Omitting optional arguments

```javascript
// no arguments, but with return type set
console.info(await Histone.invoke('string', 'split', Histone.R_JS));

// one argument, return type set
console.info(await Histone.invoke([1, 2, 3], 'join', '.', Histone.R_JS));

// no return type, no arguments
console.info(await Histone.invoke('string', 'split'));
```
