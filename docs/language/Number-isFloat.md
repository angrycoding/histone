# Number→isFloat

Returns true if a value can't be represented as integer without loosing precision, returns false in any other case.

```php
Number->isFloat()
```

Basic usage:

```smarty
<div>{{10.3->isFloat}} = true</div>
<div>{{42->isFloat}} = false</div>
<div>{{14.0->isFloat}} = false</div>
```
