# Histone.loadText

Loads text file using resource loader, previously specified using [Histone.setResourceLoader](Histone.setResourceLoader.md).

```javascript
Histone.loadText(uri[, requestProps]);
```

### Parameters

- **uri**<br> URI of the resource.
- **requestProps**<br> Optional object with request properties:
- **method** - GET (used by default) or POST.<br>
- **data** - request data, GET request sends it in the query string.<br>
- **cache** - set to false to ignore the cache.

### Return value

Returns promise of the text. It's undefined if the resource can't be loaded because the loader is not set. Promise is rejected if the loader throws an error.

### Basic example

```javascript
Histone.setResourceLoader((uri) => 'contents of ' + uri);
// contents of file.txt
console.info(await Histone.loadText('file.txt'));
```
