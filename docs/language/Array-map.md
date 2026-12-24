# Array→map

Calls a provided callback macro once for each element in an array, in order, and constructs a new array from the results:

```php
Array->map(callback[, arg1[, arg2[, ...]]])
```

- **callback** Macro that produces an element of the new Array, taking three arguments: the value of the element, the key of the element, and the array being traversed.
- **arg1, arg2, ...** Arguments to prepend to arguments provided to the callback function when invoking it.

The following code takes an array of numbers and creates a new array containing the numbers in the first array, multiplied by 100:

```smarty
{{* define mapper *}}
{{macro mapper(value)}}
    {{return value * 100}}
{{/macro}}

{{* perform mapping *}}
<div>{{[1, 4, 9]->map(mapper)->toJSON}} = [100,400,900]</div>
```

Following example shows how to use this method to create new array in desired format, out of existing one:

```smarty
{{* macro that builds HTML select with options *}}
{{macro select(items)}}
    <select>
        {{for item in items}}
            <option value="{{item.value}}">
                {{item.label}}
            </option>
        {{/for}}
    </select>
{{/macro}}

{{* original array *}}
{{var items = [
    first: 'First Item',
    second: 'Second Item',
    third: 'Third Item',
]}}

{{* used to convert an array in the format supported by select macro *}}
{{macro mapper(value, key)}}
    {{return [value: key, label: value]}}
{{/macro}}

{{* perform conversion and build HTML - select *}}
{{select(items->map(mapper))}}
```

Any arguments that follows callback, will be prepended into the list of arguments callback is invoked with:

```smarty
{{macro mapper(prefix, value)}}
    {{return prefix + value}}
{{/macro}}

{{[1, 2, 3, 4]->map(mapper, 'prefix_')->toJSON}}
```
