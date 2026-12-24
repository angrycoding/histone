# Array→every

Executes the provided callback macro once for each element present in the array until it finds one where callback returns a falsy value (a value that becomes false when converted to a boolean). If such an element is found, the every method immediately returns false. Otherwise, if callback returned a true value for all elements, every will return true. The following example tests whether all elements in the array are bigger than 10:

```smarty
{{* define test *}}
{{macro isBigEnough(element)}}
    {{return element >= 10}}
{{/macro}}

{{* perform test *}}
<div>{{[12, 5, 8, 130, 44]->every(isBigEnough)}} = false</div>
<div>{{[12, 54, 18, 130, 44]->every(isBigEnough)}} = true</div>
```

Any arguments that follows callback, will be prepended into the list of arguments callback is invoked with. The following code shows how to make previous example more generic:

```smarty
{{* define test *}}
{{macro isBigEnough(biggerThan, element)}}
    {{return element >= biggerThan}}
{{/macro}}

{{* perform test *}}
<div>{{[12, 5, 8, 130, 44]->every(isBigEnough, 10)}} = false</div>
<div>{{[12, 54, 18, 130, 44]->every(isBigEnough, 10)}} = true</div>
```
