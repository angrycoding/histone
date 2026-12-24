# Array→chunk

Chunks an array into arrays with size elements. The last chunk may contain less than size elements.

```php
Array->chunk(size)
```

- **size** The size of each chunk

Basic usage:

```smarty
<div>{{range(6)->chunk(2)->toJSON}} = [[0,1],[2,3],[4,5]]</div>
```
