# Number→isInt

Returns true if a value can be represented as integer without loosing precision, returns false in any other case.

```php
Number->isInt()
```

Basic usage:

```smarty
<div>{{10->isInt}} = true</div>
<div>{{3.14->isInt}} = false</div>
<div>{{42.0->isInt}} = true</div>
```
