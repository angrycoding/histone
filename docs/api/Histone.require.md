# Histone.require

Loads and processes the template file using resource loader, previously specified using [Histone.setResourceLoader](Histone.setResourceLoader.md).

```javascript
Histone.require(uri[, thisObj][, resultType]);
```

### Parameters

- **uri**<br> URI of the template.
- **thisObj**<br> Value that will be passed as "this" into template context. This parameter is optional and can be omitted.
- **resultType**<br> Desired result type, same as in [Template.render](Template.render.md). This parameter is optional and can be omitted.

### Return value

Returns promise of the result of template's rendering. It's undefined if the resource can't be loaded because the loader is not set. Promise is rejected if the loader throws an error.

### Basic example

```javascript
Histone.setResourceLoader((uri) => '{{this.foo}}!');
// bar!
console.info(await Histone.require('template.tpl', {foo: 'bar'}));
```
