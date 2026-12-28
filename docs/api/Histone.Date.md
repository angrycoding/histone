# Histone.Date

Used as internal Histone data type, representing dates, extends [Histone.Array](Histone.Array.md). There is internal automatic convertor for transforming JavaScript Date into Histone.Date. Used to add / modify virtual methods for Histone dates. How to use dates in templates is described in [Date](../language/Date.md).

```javascript
new Histone.Date([date][, offset]);
```

### Parameters

- **date**<br> JavaScript Date instance, used to initialize the instance. Optional, if omitted then set to the current date.
- **offset**<br> String specifying [offset](../language/Date.md#offset) from the date used for initializing the instance.

### Methods

- **toJavaScript()** - returns JavaScript Date with the same date and time, without milliseconds.

### Basic example

```javascript
// {"day":...,"month":...,"year":...,"hour":...,"minute":...,"second":...}
console.info(await Histone.invoke(new Histone.Date, 'toJSON'));
// date formatted according to the current language
console.info(await Histone('{{getDate}}').render());
// specify initial JavaScript Date
console.info(new Histone.Date(new Date));
// get date which is +3 years from now
console.info(new Histone.Date('+3Y'));
// true
console.info(new Histone.Date instanceof Histone.Date);
// true
console.info(new Histone.Date instanceof Histone.Array);
```

### Turn Histone.Date into JavaScript Date

```javascript
// true
console.info((new Histone.Date).toJavaScript() instanceof Date);
```
