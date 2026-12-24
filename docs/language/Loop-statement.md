# Loop statement

The {{for}} statement iterates over the collection, in arbitrary order, for each distinct collection item, statements can be executed:

```smarty
{{* simple loop *}}
{{for value in collection}}
    {{value}}
{{/for}}
 
{{* for loop with key and value *}}
{{for key:value in collection}}
    {{key}} = {{value}}
{{/for}}
```

The stucture can contain optional {{elseif}} and {{else}} tags, that will be processed in case if it's impossible to loop over the collection (it's empty or it's not a map):

```smarty
{{* for loop with {{elseif}} and {{else}} blocks *}}
{{var collection = null}}
{{for key:value in collection}}
    {{value}}
{{elseif some_condition}}
    collection is empty and some_condition
{{else}}
    collection is empty
{{/for}}
```

Besides key and value that is always available in the loop body (keeps key and value of the current collection's element), you can get an access to the index of the current iteration and the index of the last iteration of the current loop by working with "self" object that is always available inside the loop body:

```smarty
{{* for loop with using self.index и self.last *}}
{{var collection = [1, 2, 3, 4]}}
{{for key:value in collection}}
    << {{self.index}}, {{self.last}} >>
{{/for}}
```

key:value part of the for statement is also optional, so if you don't care about them, just omit it. You can still get an access to the key and the value of the current iteration through the "self" object:

```smarty
{{* for loop without key:value part *}}
{{for in [1, 2, 3]}}
    <div>{{self.key}} = {{self.value}}</div>
{{/for}}
```

### Labels, break and continue

`{{break}}` stops the loop, `{{continue}}` goes to the next iteration, everything printed before them is kept. Use a label to control an outer loop:

```smarty
{{for x in [1, 2] as outer}}
    {{for y in [1, 2]}}
        {{if y = 2}}{{continue outer}}{{/if}}
        {{x}}{{y}}
    {{/for}}
{{/for}}
```

### while

The body is repeated while the condition is true. Without the condition the loop only ends with `{{break}}`:

```smarty
{{while}}
    {{self.iteration}}
    {{if self.iteration = 2}}{{break}}{{/if}}
{{/while}}
```

`self.iteration` is the number of the current iteration (starts from 0), `self.condition` is the value of the condition. Both are available in the body only, not in the condition itself.

### self object

Built-in self array can be used to obtain useful information about current macro scope, following properties are available:

- key - current array item's key
- value - current array item's value
- index - current iteration's index (starts from 0)
- last - last iteration's index (array size - 1)

The following code uses index property to produce so called "zebra":

```smarty
{{for in [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]}}
    <div style="color: {{self.index != self.last ? (
        self.index % 2 ? 'red' : 'black'
    ) : 'blue'}}">{{self->toJSON}}</div>
{{/for}}
```
