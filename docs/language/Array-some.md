# Array→some

Executes provided callback macro once for each element present in the array until it finds one where callback returns a true value. If such an element is found, some immediately returns true, otherwise, some returns false. The following example tests whether any element in the array is bigger than 10:

```smarty
{{* define test *}}
{{macro isBiggerThan10(element)}}
    {{return element > 10}}
{{/macro}}

{{* perform test *}}
<div>{{[2, 5, 8, 1, 4]->some(isBiggerThan10)}} = false</div>
<div>{{[12, 5, 8, 1, 4]->some(isBiggerThan10)}} = true</div>
```

Any arguments that follows callback, will be prepended into the list of arguments callback is invoked with. The following code shows how to make previous example more generic:

```smarty
{{* define test *}}
{{macro isBiggerThan(biggerThan, element)}}
    {{return element > biggerThan}}
{{/macro}}

{{* perform test *}}
<div>{{[2, 5, 8, 1, 4]->some(isBiggerThan, 10)}} = false</div>
<div>{{[12, 5, 8, 1, 4]->some(isBiggerThan, 10)}} = true</div>
```
