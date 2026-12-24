# Boolean→isBoolean

Always returns true for Boolean values.

```php
Boolean->isBoolean()
```

For the values of other types, always returns false:

```smarty
<div>{{true->isBoolean}} = true</div>
<div>{{false->isBoolean}} = true</div>
<div>{{123->isBoolean}} = false</div>
<div>{{'STRING_VALUE'->isBoolean}} = false</div>
```
