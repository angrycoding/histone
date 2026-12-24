# Template.render

Renders the template.

```javascript
Histone(...).render([thisObj][, resultType]);
```

### Parameters

- **thisObj**<br> Value that will be passed as "this" into template context, while rendering it, will be automatically converted into Histone value using [Histone.toHistone](Histone.toHistone.md) method. This parameter is optional and can be omitted.
- **resultType**<br> Desired result type, can be set to Histone.R_JS (result will always be converted to JavaScript), Histone.R_STRING (result will be converted to String), defaults to Histone.R_HISTONE. This parameter is optional and can be omitted.

### Return value

Returns promise of the result. Promise is rejected if any method or resource loader throws an error.

### Basic example

```javascript
// 4
console.info(await Histone('{{2 * 2}}').render());
// true
console.info(await Histone('{{return [1, 2, 3]}}').render() instanceof Histone.Array);
```

### Specify desired result type

```javascript
// true
console.info(await Histone('{{return [1, 2, 3]}}').render(Histone.R_JS) instanceof Array);
// string
console.info(typeof await Histone('{{return [1, 2, 3]}}').render(Histone.R_STRING));
```

### Specify thisObj

```javascript
// [1,2,3,4]
console.info(await Histone('{{this->toJSON}}').render([1, 2, 3, 4]));
// {"foo":"bar"}
console.info(await Histone('{{this->toJSON}}').render({foo: 'bar'}));
```

### Handling errors

```javascript
Histone.register(Histone.Global.prototype, 'broken', async () => {
    throw new Error('something is wrong');
});

try {
    await Histone('{{broken}}').render();
} catch (error) {
    // something is wrong
    console.info(error.message);
}
```
