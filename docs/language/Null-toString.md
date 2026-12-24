# Null→toString

Always returns "null" string for Null values.

```php
Null->toString()
```

For the values of other types, returns string which depends on the variable's type and value:

```smarty
<div>{{null->toString}} = null</div>
<div>{{'STRING_VALUE'->toString}} = STRING_VALUE</div>
<div>{{true->toString}} = true</div>
```
