# Histone

Constructs instance of [Template](Template.md) class and serves as container for exposed properties and methods.

```javascript
Histone(template[, baseURI]);
```

### Parameters

- **template**<br> Template passed as String or AST.
- **baseURI**<br> Base URI of the template, which is passed as the first argument.

### Return value

Returns instance of [Template](Template.md) class.

### Static properties

**Histone.version**

Version of Histone template engine as JavaScript String.

**Histone.R_JS**

Used in [Template.render](Template.render.md#specify-desired-result-type), [Histone.register](Histone.register.md#using-histoner_js-and-histoner_histone-to-specify-desired-argument-type) and [Histone.invoke](Histone.invoke.md#using-histoner_js-and-histoner_histone-to-specify-desired-return-type) to set desired return or argument type.

**Histone.R_HISTONE**

Used in [Template.render](Template.render.md#specify-desired-result-type), [Histone.register](Histone.register.md#using-histoner_js-and-histoner_histone-to-specify-desired-argument-type) and [Histone.invoke](Histone.invoke.md#using-histoner_js-and-histoner_histone-to-specify-desired-return-type) to set desired return or argument type.

**Histone.R_STRING**

Used in [Template.render](Template.render.md#specify-desired-result-type) to set desired return type.

**Histone.R_SELF**

Used in [Histone.register](Histone.register.md#using-histoner_self-to-specify-that-method-returns-the-value-itself) to specify that method returns self.

**Histone.M_GET**

Used in [Histone.register](Histone.register.md#using-histonem_get-to-specify-property-getter) and [Histone.invoke](Histone.invoke.md#using-histonem_get-to-invoke-property-getter) to specify or invoke property getter.

**Histone.M_CALL**

Used in [Histone.register](Histone.register.md#using-histonem_call-to-specify-call-handler) and [Histone.invoke](Histone.invoke.md#using-histonem_call-to-invoke-call-handler) to specify or invoke call handler.

**Histone.M_TOJS**

Used in [Histone.register](Histone.register.md#using-histonem_tojs-to-specify-tojavascript-convertor), [Histone.invoke](Histone.invoke.md#using-histonem_tojs-to-invoke-tojavascript-convertor) and [Histone.toJavaScript](Histone.toJavaScript.md) to specify or invoke method which is responsible for converting Histone value into JavaScript value.

**Base**

Holds reference to the [Histone.Base](Histone.Base.md) constructor (used as virtual parent for all Histone data types).

**Undefined**

Holds reference to the [Histone.Undefined](Histone.Undefined.md) constructor.

**Null**

Holds reference to the [Histone.Null](Histone.Null.md) constructor.

**Boolean**

Holds reference to the [Histone.Boolean](Histone.Boolean.md) constructor.

**Number**

Holds reference to the [Histone.Number](Histone.Number.md) constructor.

**Histone.String**

Holds reference to the [Histone.String](Histone.String.md) constructor.

**RegExp**

Holds reference to the [Histone.RegExp](Histone.RegExp.md) constructor.

**Macro**

Holds reference to the [Histone.Macro](Histone.Macro.md) constructor.

**Array**

Holds reference to the [Histone.Array](Histone.Array.md) constructor.

**Date**

Holds reference to the [Histone.Date](Histone.Date.md) constructor.

**Global**

Holds reference to the [Histone.Global](Histone.Global.md) constructor.

**Histone.global**

Holds reference to the instance of [Histone.Global](Histone.Global.md), which is used as global object in the template runtime.

### Static methods

**Histone.setCache**

Enables or disables internal Histone cache

**[Histone.clearCache](Histone.clearCache.md)**

Clears internal Histone cache.

**Histone.setLanguage**

Sets current locale

**[Histone.setResourceLoader](Histone.setResourceLoader.md)**

Sets up resource loader which is going to be responsible for handling network requests.

**[Histone.toJSON](Histone.toJSON.md)**

Converts it's argument into a JSON String, calls previously registered toJSON method internally. Provides more convenient way of doing the same thing, rather than using [Histone.invoke](Histone.invoke.md).

**[Histone.toString](Histone.toString.md)**

Converts it's argument into a JavaScript String, calls previously registered toString method internally. Provides more convenient way of doing the same thing, rather than using [Histone.invoke](Histone.invoke.md).

**[Histone.toNumber](Histone.toNumber.md)**

Converts it's argument into a JavaScript Number, calls previously registered toNumber method internally. Provides more convenient way of doing the same thing, rather than using [Histone.invoke](Histone.invoke.md).

**[Histone.invokeSync](Histone.invokeSync.md)**

Same as [Histone.invoke](Histone.invoke.md), but returns the result itself, not a promise.

**[Histone.toBoolean](Histone.toBoolean.md)**

Converts it's argument into a JavaScript Boolean, calls previously registered toBoolean method internally. Provides more convenient way of doing the same thing, rather than using [Histone.invoke](Histone.invoke.md).

**[Histone.toJavaScript](Histone.toJavaScript.md)**

Converts it's argument into a JavaScript value, calls previously registered [Histone.M_TOJS](Histone.register.md#using-histonem_tojs-to-specify-tojavascript-convertor) method internally. Provides more convenient way of doing the same thing, rather than using [Histone.invoke](Histone.invoke.md#using-histonem_tojs-to-invoke-tojavascript-convertor).

**[Histone.toHistone](Histone.toHistone.md)**

Converts it's argument into a Histone value. If the value is previously registered value, returns the value itself, otherwise attempts to convert passed value.

**[Histone.loadText](Histone.loadText.md)**

Loads text file using resource loader, previously specified using [Histone.setResourceLoader](Histone.setResourceLoader.md). Returns a promise.

**[Histone.loadJSON](Histone.loadJSON.md)**

Loads JSON file using resource loader, previously specified using [Histone.setResourceLoader](Histone.setResourceLoader.md). Returns a promise.

**[Histone.require](Histone.require.md)**

Loads and processes the template file using resource loader specified using [Histone.setResourceLoader](Histone.setResourceLoader.md). Returns a promise.

**[Histone.register](Histone.register.md)**

Registers virtual method that adds or modifies one of the built-in Histone data types or custom data type.

**[Histone.unregister](Histone.unregister.md)**

Unregisters (removes) previously registered (by [Histone.register](Histone.register.md)) virtual method.

**[Histone.invoke](Histone.invoke.md)**

Calls previously registered (by [Histone.register](Histone.register.md)) virtual method and returns the result of it's invocation.
