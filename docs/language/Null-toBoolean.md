# Null→toBoolean

Always returns false for Null values.

```php
Null->toBoolean()
```

For the values of other types, returns boolean value which depends on the variable's type and value:

```smarty
<div>{{null->toBoolean}} = false</div>
<div>{{'NOT_EMPTY_STRING'->toBoolean}} = true</div>
<div>{{''->toBoolean}} = false</div>
```
