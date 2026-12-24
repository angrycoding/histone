# Number→toNumber

Always returns value as "it is" for Number values.

```php
Number->toNumber([defaultValue])
```

For the values of other types, returns Number which depends on the variable's type and value, accepts one optional argument which will be returned in case if the value cannot be converted to Number:

```smarty
<div>{{10->toNumber}} = 10</div>
<div>{{0->toNumber}} = 0</div>
<div>{{'STRING_VALUE'->toNumber}} = </div>
<div>{{'STRING_VALUE'->toNumber(42)}} = 42</div>
<div>{{'STRING_VALUE'->toNumber('NaN')}} = NaN</div>
```
