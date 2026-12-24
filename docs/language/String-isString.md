# String→isString

Always returns true for String values (no matter if it's empty or not).

```php
String->isString()
```

For the values of other types, always returns false:

```smarty
<div>{{'string'->isString}} = true</div>
<div>{{''->isString}} = true</div>
<div>{{0->isString}} = false</div>
<div>{{true->isString}} = false</div>
<div>{{[1, 2, 3]->isString}} = false</div>
```
