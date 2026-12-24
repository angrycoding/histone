# Histone.loadText

Loads text file using resource loader, previously specified using [Histone.setResourceLoader](Histone.setResourceLoader.md) asynchronously.

```javascript
Histone.loadText(templateURI, callback, requestProps);
```

### Parameters

- **templateURI**<br>
- **callback**<br>
- **requestProps**<br>

### Return value

Method returns no value.

### Basic example

```javascript
// ...
Histone.loadText('file.txt', function(result) {
    console.info(result);
});
```
