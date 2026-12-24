# Array→keys

Returns an array whose elements are strings corresponding to the keys found in the array, the ordering of the keys is the same as that given by the original array.

```php
Array->keys()
```

Basic usage:

```smarty
<div>{{[1, 2, 3]->keys->toJSON}} = ["0","1","2"]</div>
<div>{{[foo: 'bar', bar: 'foo']->keys->toJSON}} = ["foo","bar"]</div>
<div>{{[bar: 'foo', foo: 'bar']->keys->toJSON}} = ["bar","foo"]</div>
<div>{{[]->keys->toJSON}} = []</div>
```
