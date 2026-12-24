# Boolean→toString

Returns string representation of Boolean value.

```php
Boolean->toString()
```

For the values of other types, returns string which depends on the variable's type and value:

```smarty
<div>{{true->toString}} = true</div>
<div>{{false->toString}} = false</div>
<div>{{'STRING_VALUE'->toString}} = STRING_VALUE</div>
<div>{{123->toString}} = 123</div>
```
