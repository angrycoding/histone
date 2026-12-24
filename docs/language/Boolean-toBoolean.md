# Boolean→toBoolean

Always returns value as "it is" for Boolean values.

```php
Boolean->toBoolean()
```

For the values of other types, returns Boolean which depends on the variable's type and value:

```smarty
<div>{{true->toBoolean}} = true</div>
<div>{{false->toBoolean}} = false</div>
<div>{{'STRING_VALUE'->toBoolean}} = true</div>
<div>{{''->toBoolean}} = false</div>
```
