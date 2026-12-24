# String→toJSON

Returns JSON representation of String value.

```php
String->toJSON()
```

For the values of other types, returns string which depends on the variable's type and value:

```smarty
<div>{{'string'->toJSON}} = "string"</div>
<div>{{''->toJSON}} = ""</div>
<div>{{0.42->toJSON}} = 0.42</div>
<div>{{true->toJSON}} = true</div>
```
