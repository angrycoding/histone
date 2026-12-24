# Template.getBaseURI

```javascript
Histone(...).getBaseURI();
```

### Parameters

Method takes no parameters.

### Return value

Returns base URI of the template, used to construct the instance.

### Basic example

```javascript
// /MY_BASE_URI
console.info(Histone('{{2 * 2}}', '/MY_BASE_URI').getBaseURI());
```
