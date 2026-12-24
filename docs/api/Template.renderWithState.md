# Template.renderWithState

Same as [Template.render](Template.render.md), but also tells if the result can be cached.

```javascript
Histone(...).renderWithState([thisObj][, resultType]);
```

### Parameters

Same as [Template.render](Template.render.md#parameters) has.

### Return value

Returns promise of the object with two properties:

- **value** - template rendering result.
- **state** - Histone.V_CLEAN if the result is always the same, Histone.V_DIRTY if it depends on "this", current date, random numbers and so on.

### Basic example

```javascript
const { value, state } = await Histone('{{2 * 2}}').renderWithState();
// 4 true
console.info(value, state === Histone.V_CLEAN);

const result = await Histone('{{getDate}}').renderWithState();
// true
console.info(result.state === Histone.V_DIRTY);
```
