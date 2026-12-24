# Histone.setResourceLoader

Sets up resource loader which is going to be responsible for handling network requests.

```javascript
Histone.setResourceLoader(resourceLoader);
```

### Parameters

- **resourceLoader**<br> JavaScript Function that is going to be responsible for handling network requests, this function returns contents of the resource (or its promise) and has two arguments:
- **uri** - requested resource URI.<br>
- **props** - JavaScript Object filled with request properties: method, cache and data (POST only).<br>

### Return value

Method returns no value.

### Basic example

```javascript
// set up dummy resource loader
Histone.setResourceLoader(async (uri, props) => {
    console.info('[ LOADING ]', uri, props);
    return 'RESULT';
});

// RESULT
console.info(await Histone('{{loadText("foobar")}}').render());
```
