# Histone.unregister

Unregisters (removes) previously registered (using [Histone.register](Histone.register.md)) virtual method.

```javascript
Histone.register(prototypeObj, methodName);
```

### Parameters

- **prototypeObj**<br> JavaScript prototype object where to look for the method.
- **methodName**<br> The name of the method to be unregistered (removed) from the list of the virtual methods registered for the prototype, specified as the first argument, can be JavaScript String or magic method id: [Histone.M_GET](Histone.register.md#using-histonem_get-to-specify-property-getter), [Histone.M_CALL](Histone.register.md#using-histonem_call-to-specify-call-handler) or [Histone.M_TOJS](Histone.register.md#using-histonem_tojs-to-specify-tojavascript-convertor).

### Return value

Returns **true** if the method was successfully unregistered and **false** in any other case.

### Basic example

```javascript
// true
console.info(await Histone.invoke('string', 'split') instanceof Histone.Array);
// true
console.info(Histone.unregister(Histone.String.prototype, 'split'));
// true
console.info(await Histone.invoke('string', 'split') === undefined);
// false
console.info(Histone.unregister(Histone.String.prototype, 'NO_SUCH_METHOD'));
```
