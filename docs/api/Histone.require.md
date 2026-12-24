# Histone.require

Loads and processes the template file using resource loader, previously specified using [Histone.setResourceLoader](Histone.setResourceLoader.md) asynchronously.

```javascript
Histone.require(templateURI, callback, thisObj);
```

### Parameters

- **templateURI**<br>
- **callback**<br>
- **thisObj**<br>

### Return value

Method returns no value.

### Basic example

```javascript
// ...
Histone.require('template.tpl', function(result) {
    console.info(result);
}, {foo: 'bar'});
```
