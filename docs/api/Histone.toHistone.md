# Histone.toHistone

Converts it's argument into a Histone value. If the value is previously registered value, returns the value itself, otherwise attempts to convert passed value.

```javascript
Histone.toHistone([value]);
```

### Parameters

- **value**<br> Value which is going to be converted to Histone value. Optional, if omitted set to undefined.

### Return value

Returns Histone value representing the JavaScript value specified by the argument. Rules are following:

- If the value is previously registered value, return value as is
- If the value is instance of JavaScript Date, convert value into [Histone.Date](Histone.Date.md)
- Otherwise convert value into [Histone.Array](Histone.Array.md)

### Basic example

```javascript
// true
console.info(Histone.toHistone(/regexp/) instanceof Histone.RegExp);
// true
console.info(Histone.toHistone(new Date) instanceof Histone.Date);
// true
console.info(Histone.toHistone([1, 2, 3, 4]) instanceof Histone.Array);
// true
console.info(Histone.toHistone({foo: "bar"}) instanceof Histone.Array);
// true
console.info(Histone.toHistone(function(){}) instanceof Histone.Array);
```
