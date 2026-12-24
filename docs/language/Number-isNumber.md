# Number→isNumber

Always returns true for Number values (no matter if it's integer or float, negative or positive).

```php
Number->isNumber()
```

For the values of other types, always returns false:

```smarty
<div>{{10->isNumber}} = true</div>
<div>{{.23->isNumber}} = true</div>
<div>{{0->isNumber}} = true</div>
<div>{{true->isNumber}} = false</div>
<div>{{'STRING_VALUE'->isNumber}} = false</div>
```
