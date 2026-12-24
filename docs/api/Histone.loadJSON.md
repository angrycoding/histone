# Histone.loadJSON

Loads JSON file using resource loader, previously specified using [Histone.setResourceLoader](Histone.setResourceLoader.md) asynchronously.

```javascript
Histone.loadJSON(uri, callback, requestProps);
```

### Parameters

- **uri**<br>
- **callback**<br>
- **requestProps**<br>

### Return value

Method returns no value.

### Basic example

```javascript
// ...
Histone.loadJSON('file.json', function(result) {
    console.info(result);
});
```
