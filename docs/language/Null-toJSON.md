# Null→toJSON

Always returns "null" for Null values.

```php
Null->toJSON()
```

For the values of other types, returns JSON value which depends on the variable's type and value:

```smarty
<div>{{null->toJSON}} = null</div>
<div>{{true->toJSON}} = true</div>
<div>{{'string'->toJSON}} = "string"</div>
<div>{{[1, 2, 3]->toJSON}} = [1,2,3]</div>
```
