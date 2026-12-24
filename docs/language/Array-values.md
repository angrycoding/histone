# Array→values

Returns all the values from the array and indexes the array numerically.

```php
Array->values()
```

Basic usage:

```smarty
{{["size": "XL", "color": "gold"]->values->toJSON}} = ["XL","gold"]
```
