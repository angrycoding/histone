# Array→filter

Calls a provided callback macro once for each element in an array, and constructs a new array of all the values for which callback returns a true value:

```php
Array->filter(callback[, arg1[, arg2[, ...]]])
```

- **callback** Macro to test each element of the array. Invoked with three arguments: the value of the element, the key of the element, and the array being traversed. Return true to keep the element, false otherwise.
- **arg1, arg2, ...** Arguments to prepend to arguments provided to the callback function when invoking it.

The following example uses filter to create a filtered array that has all elements with values less than 10 removed:

```smarty
{{* define filter *}}
{{macro isBigEnough(element)}}
    {{return element >= 10}}
{{/macro}}

{{* perform filtering *}}
<div>{{[12, 5, 8, 130, 44]->filter(isBigEnough)->toJSON}} = [12,130,44]</div>
```

Any arguments that follows callback, will be prepended into the list of arguments callback is invoked with. The following code shows how to make previous example more generic:

```smarty
{{* define filter *}}
{{macro isBigEnough(biggerThan, element)}}
    {{return element >= biggerThan}}
{{/macro}}

{{* perform filtering *}}
<div>{{[12, 5, 8, 130, 44]->filter(isBigEnough, 10)->toJSON}} = [12,130,44]</div>
```
