# Number→toString

Returns string representation of Number value.

```php
Number->toString()
```

For the values of other types, returns string which depends on the variable's type and value:

```smarty
<div>{{123->toString}} = 123</div>
<div>{{.14->toString}} = 0.14</div>
<div>{{'STRING_VALUE'->toString}} = STRING_VALUE</div>
<div>{{true->toString}} = true</div>
```
