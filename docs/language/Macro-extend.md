# Macro→extend

Creates a new macro and extends it with the set of properties taken from the array supplied by it's argument.

```php
Macro->extend(array)
```

It allows you to read properties of associated array through the macro, using "." and "[]" operators:

```smarty
{{macro inputWidget(type)}}
    <input type="{{type}}" />
{{/macro}}

{{var inputWidget = inputWidget->extend([
    EMAIL: 'email',
    TEXT: 'text',
    PASSWORD: 'password'
])}}

{{inputWidget(inputWidget.PASSWORD)}}
```
