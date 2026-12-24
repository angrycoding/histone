# Macro→call

The call method calls a macro with a given list of arguments provided as an array.

```php
Macro->call([arg1[, arg2[, ...]]])
```

```smarty
{{macro myMacro(a, b, c, d)}}
    <div>a = {{a}}</div>
    <div>b = {{b}}</div>
    <div>c = {{c}}</div>
    <div>d = {{d}}</div>
{{/macro}}

{{myMacro->call([1, 2, 3, 4])}}
```

Arguments supplied to the call method does not necessarily have to be an array, in this case call method will behave like a regular macro call:

```smarty
{{macro myMacro(a, b, c, d)}}
    <div>a = {{a}}</div>
    <div>b = {{b}}</div>
    <div>c = {{c}}</div>
    <div>d = {{d}}</div>
{{/macro}}

{{myMacro->call(1, 2, 3, 4)}}
```

Mixing arrays with non-array arguments are also supported:

```smarty
{{macro myMacro(a, b, c, d)}}
    <div>a = {{a}}</div>
    <div>b = {{b}}</div>
    <div>c = {{c}}</div>
    <div>d = {{d}}</div>
{{/macro}}

{{myMacro->call([1, 2], 3, 4)}}
```
