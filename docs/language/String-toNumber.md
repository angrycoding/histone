# String→toNumber

Returns Number representation of a String value.

```php
String->toNumber([defaultValue])
```

For the values of other types, returns Number which depends on the variable's type and value, accepts one optional argument which will be returned in case if the value cannot be converted to Number:

```smarty
<div>{{"10"->toNumber}} = 10</div>
<div>{{"0"->toNumber}} = 0</div>
<div>{{'NOT_A_NUMBER'->toNumber}} = </div>
<div>{{'NOT_A_NUMBER'->toNumber(42)}} = 42</div>
<div>{{'NOT_A_NUMBER'->toNumber('NaN')}} = NaN</div>
```
