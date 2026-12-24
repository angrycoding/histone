# Histone.register

Registers virtual method that extends (add or modify method) built-in or custom Histone data type.

```javascript
Histone.register(prototypeObj, methodName, value[, argType]);
```

### Parameters

- **prototypeObj**<br> JavaScript prototype object on which to define the method, this can be your own prototype or one of built-in data types:

- [Histone.Base.prototype](Histone.Base.md)
- [Histone.Undefined.prototype](../language/Undefined.md)
- [Histone.Null.prototype](../language/Null.md)
- [Histone.Boolean.prototype](../language/Boolean.md)
- [Histone.Number.prototype](../language/Number.md)
- [Histone.String.prototype](../language/String.md)
- [Histone.RegExp.prototype](../language/RegExp.md)
- [Histone.Array.prototype](../language/Array.md)
- [Histone.Date.prototype](Histone.Date.md)
- [Histone.Macro.prototype](../language/Macro.md)
- [Histone.Global.prototype](Histone.Global.md)

- **methodName**<br> The name of the method to be defined or modified, specified as string or magic method id: [Histone.M_GET](#using-histonem_get-to-specify-property-getter), [Histone.M_CALL](#using-histonem_call-to-specify-call-handler) or [Histone.M_TOJS](#using-histonem_tojs-to-specify-tojavascript-convertor).
- **value**<br> Method handler, anything except function will be returned "as is". In case if set to [Histone.R_SELF](#using-histoner_self-to-specify-that-method-returns-the-value-itself), instance of a value on which called the method will be returned. If set to function, then called with following parameters:
- **self** - value, provided for the call.<br>
- **args** - array of arguments.<br>
- **scope** - instance of Histone.Processor.<br>
- **ret** - function that should be called to return the result (set only in case of asynchronous call).
- **argType**<br> Desired argument type, can be set to [Histone.R_JS](#using-histoner_js-and-histoner_histone-to-specify-desired-argument-type) (arguments will always be converted to JavaScript), defaults to [Histone.R_HISTONE](#using-histoner_js-and-histoner_histone-to-specify-desired-argument-type). This parameter is optional and can be omitted.

### Return value

Returns **true** if the method was successfully registered and **false** in any other case.

### Basic example

```javascript
// register global method
Histone.register(Histone.Global.prototype, 'hello', 'world');
// world
Histone('{{global->hello}}').render(console.info);
```

### Specify handler as function

```javascript
// register global method
Histone.register(Histone.Global.prototype, 'hello', function(self, args) {
    return 'Hello ' + args[0] + '!';
});
// Hello world!
Histone('{{global->hello("world")}}').render(console.info);
```

### Specify asynchronous handler

```javascript
// register global method
Histone.register(Histone.Global.prototype, 'hello', function(self, args, scope, ret) {
    setTimeout(function() {
        ret('Hello ' + args[0] + '!');
    }, 1000);
});
// Hello world!
Histone('{{global->hello("world")}}').render(console.info);
```

### Using Histone.M_GET to specify property getter

```javascript
// register property getter for a String
Histone.register(Histone.String.prototype, Histone.M_GET, function(self, args) {
    return self[args[0]];
});
// s
Histone('{{"string"[0]}}').render(console.info);
```

### Using Histone.M_CALL to specify call handler

```javascript
// register property getter for a String
Histone.register(Histone.String.prototype, Histone.M_CALL, function(self, args) {
    return "hello from Histone.M_CALL";
});
// hello from Histone.M_CALL
Histone('{{"string"()}}').render(console.info);
```

### Using Histone.M_TOJS to specify toJavaScript convertor

```javascript
// register custom toJavaScript convertor
Histone.register(Histone.Array.prototype, Histone.M_TOJS, function(self, args) {
    return "MY_ARRAY_AS_JS";
});
// instantiate Histone.Array
var myArray = new Histone.Array;
// MY_ARRAY_AS_JS
console.info(Histone.toJavaScript(myArray));
```

### Using Histone.R_SELF to specify that method returns the value itself

```javascript
// register custom toJavaScript convertor
Histone.register(Histone.Array.prototype, 'dummy', Histone.R_SELF);
// [1,2,3]
Histone('{{[1, 2, 3]->dummy->toJSON}}').render(console.info);
```

### Using Histone.R_JS and Histone.R_HISTONE to specify desired argument type

```javascript
// convert arguments to JavaScript values
Histone.register(Histone.Global.prototype, 'doSomethingJS', function(self, args) {
    // argument will always be converted to JavaScript value
    return (args[0] instanceof Array);
}, Histone.R_JS);

// convert arguments to Histone values
// (Histone.R_HISTONE is the default value, so it's not necessary to specify it explicitly)
Histone.register(Histone.Global.prototype, 'doSomethingHistone', function(self, args) {
    // argument will always be converted to Histone value
    return (args[0] instanceof Histone.Array);
}, Histone.R_HISTONE);

// true
Histone('{{doSomethingJS([1, 2, 3])}}').render(console.info);
// true
Histone('{{doSomethingHistone([1, 2, 3])}}').render(console.info);
```
