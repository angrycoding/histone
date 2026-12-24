# Histone.clearCache

Clears internal Histone cache used for caching results of network operations, template rendering and so on. It's hard to say what exactly is going to be cleared, because cache is widely used across all engine and basically anything can use it's capabilities.

```javascript
Histone.clearCache();
```

### Parameters

This method takes no parameters.

### Return value

This method returns no value.

### Basic example

```javascript
// clear cache every minute
setInterval(Histone.clearCache, 60000);
```
