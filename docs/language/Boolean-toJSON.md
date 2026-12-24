# Boolean→toJSON

Returns JSON representation of Boolean value.

```php
Boolean->toJSON()
```

For the values of other types, returns string which depends on the variable's type and value:

```smarty
<div>{{true->toJSON}} = true</div>
<div>{{false->toJSON}} = false</div>
<div>{{'STRING_VALUE'->toJSON}} = "STRING_VALUE"</div>
<div>{{123->toJSON}} = 123</div>
```
