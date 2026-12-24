# Number→toBoolean

Returns true for any non-zero Number and false in any other case.

```php
Number->toBoolean()
```

For the values of other types, returns Boolean which depends on the variable's type and value:

```smarty
<div>{{123->toBoolean}} = true</div>
<div>{{0->toBoolean}} = false</div>
<div>{{0.00001->toBoolean}} = true</div>
<div>{{'STRING_VALUE'->toBoolean}} = true</div>
<div>{{''->toBoolean}} = false</div>
```
