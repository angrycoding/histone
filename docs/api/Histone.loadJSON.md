# Histone.loadJSON

Loads JSON file using resource loader, previously specified using [Histone.setResourceLoader](Histone.setResourceLoader.md).

```javascript
Histone.loadJSON(uri[, requestProps][, resultType]);
```

### Parameters

- **uri**<br> URI of the resource.
- **requestProps**<br> Optional object with request properties:
- **method** - GET (used by default) or POST.<br>
- **data** - request data, GET request sends it in the query string.<br>
- **cache** - set to false to ignore the cache.
- **resultType**<br> Set to Histone.R_JS to convert the result to JavaScript, defaults to Histone.R_HISTONE. This parameter is optional and can be omitted.

### Return value

Returns promise of the parsed JSON, or undefined if it's not valid. It's undefined if the resource can't be loaded because the loader is not set. Promise is rejected if the loader throws an error.

### Basic example

```javascript
Histone.setResourceLoader((uri) => '{"foo": "bar"}');
// bar
console.info((await Histone.loadJSON('file.json')).get('foo'));
// bar
console.info((await Histone.loadJSON('file.json', Histone.R_JS)).foo);
```
