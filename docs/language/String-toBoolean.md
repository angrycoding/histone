# String→toBoolean

Returns true for any non-empty String and false in any other case.

```php
String->toBoolean()
```

For the values of other types, returns Boolean which depends on the variable's type and value:

```smarty
<div>{{'string'->toBoolean}} = true</div>
<div>{{''->toBoolean}} = false</div>
<div>{{0.00001->toBoolean}} = true</div>
<div>{{(-42)->toBoolean}} = true</div>
```
