# String→toString

Always returns value as "it is" for String values.

```php
String->toString()
```

For the values of other types, returns String which depends on the variable's type and value:

```smarty
<div>{{'string'->toString}} = string</div>
<div>{{42->toString}} = 42</div>
<div>{{true->toString}} = true</div>
```
