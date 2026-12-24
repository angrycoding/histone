# RegExp→test

The test method executes a search for a match between a regular expression and a specified string. Returns true or false.

```php
RegExp->test(value)
```

If supplied value was not a string, then it will be implicitly converted to string, basic usage:

```smarty
<div>{{/^[a-z]+$/->test('abc')}} = true</div>
<div>{{/^[a-z]+$/->test('abc3')}} = false</div>
<div>{{/[0-9]+/->test('answer is 42')}} = true</div>
<div>{{/^[0-9]+$/->test(42)}} = true</div>
<div>{{/^[0-9]+$/->test(0.42)}} = false</div>
<div>{{/^[0-9.]+$/->test(0.42)}} = true</div>
```
