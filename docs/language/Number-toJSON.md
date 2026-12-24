# Number→toJSON

Returns JSON representation of Number value.

```php
Number->toJSON()
```

For the values of other types, returns string which depends on the variable's type and value:

```smarty
<div>{{10->toJSON}} = 10</div>
<div>{{0->toJSON}} = 0</div>
<div>{{0.42->toJSON}} = 0.42</div>
<div>{{'STRING_VALUE'->toJSON}} = "STRING_VALUE"</div>
<div>{{true->toJSON}} = true</div>
```
