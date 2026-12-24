# Null→isNull

Always returns true for Null values.

```php
Null->isNull()
```

For the values of other types, always returns false:

```smarty
<div>{{null->isNull}} = true</div>
<div>{{UNDEFINED_VALUE->isNull}} = false</div>
<div>{{'STRING_VALUE'->isNull}} = false</div>
```
