# Array→slice

Returns the sequence of elements from the array as specified by the offset and length parameters:

```php
Array->slice([offset = NULL[, length = NULL]])
```

- **offset** If offset is non-negative, the sequence will start at that offset in the array. If offset is negative, the sequence will start that far from the end of the array. If offset is omitted or it's not an integer, then offset is considered to be = 0.
- **length** If length is given and is positive, then the sequence will have up to that many elements in it. If the array is shorter than the length, then only the available array elements will be present. If length is given and is negative then the sequence will stop that many elements from the end of the array. If it is omitted, then the sequence will have everything from offset up until the end of the array.
