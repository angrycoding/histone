# Macro→bind

The purpose of bind method is to create a new macro (a bound macro) with the same macro body and pre-specified initial arguments. These arguments are inserted at the start of the arguments passed to the target macro, followed by the arguments passed to the bound macro, whenever the bound macro is called.

```php
Macro->bind([arg1[, arg2[, ...]]])
```

- **arg1, arg2, ...** Arguments to prepend to arguments provided to the bound macro when invoking the target macro.

Try following example to get better understanding:

```smarty
{{macro myMacro(a, b, c, d)}}
    <div>a = {{a}}</div>
    <div>b = {{b}}</div>
    <div>c = {{c}}</div>
    <div>d = {{d}}</div>
{{/macro}}

{{var bound = myMacro->bind('foo', 'bar')}}

{{bound(10, 20)}}
```
