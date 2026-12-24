# Template.render

```javascript
Histone(...).render([callback][, resultType][, thisObj]);
```

### Parameters

- **callback**<br> Optional callback function to be called when the rendering is finished, has one argument:
- **result** - template rendering result.
- **resultType**<br> Desired result type, can be set to Histone.R_JS (result will always be converted to JavaScript), Histone.R_STRING (result will be converted to String), defaults to Histone.R_HISTONE. This parameter is optional and can be omitted.
- **thisObj**<br> Value that will be passed as "this" into template context, while rendering it, will be automatically converted into Histone value using [Histone.toHistone](Histone.toHistone.md) method. This parameter is optional and can be omitted.

### Return value

In case if callback parameter is omitted, returns the result of template's rendering.

### Basic example

```javascript
// render with callback function
Histone('{{2 * 2}}').render(function(result) {
    // 4
    console.info(result);
});
// use console.info as callback function, result = 4
Histone('{{2 * 2}}').render(console.info);
// check returned value, result = true
console.info(Histone('{{return [1, 2, 3]}}').render() instanceof Histone.Array);
```

### Use render without callback function

```javascript
// 4
console.info(Histone('{{2 * 2}}').render());
```

### Specify desired result type

```javascript
// true
console.info(Histone('{{return [1, 2, 3]}}').render(Histone.R_JS) instanceof Array);
// specify Histone.R_STRING as desired result type
Histone('{{return [1, 2, 3]}}').render(function(result) {
    // string
    console.info(typeof result);
}, Histone.R_STRING);
```

### Specify thisObj

```javascript
// [1,2,3,4]
console.info(Histone('{{this->toJSON}}').render([1, 2, 3, 4]));
// same thing, but using callback
Histone('{{this->toJSON}}').render(function(result) {
    // {"foo":"bar"}
    console.info(result);
}, {foo: 'bar'});
```
