# Undefined

**Undefined** is a special data type, which is used for uninitialized variable values. Any variable before it's declaration has the value of this type:

```smarty
{{* myVar is undeclared, result: true *}}
{{myVar->isUndefined}}

{{* define a variable *}}
{{var myVar = 10}}

{{* myVar - equals to 10, result: false *}}
{{myVar->isUndefined}}
```

Another way to create a variable of **Undefined** data type is to use special "undefined" literal:

```smarty
{{* true *}}
{{undefined->isUndefined}}

{{* set x = undefined *}}
{{var x = undefined}}

{{* true *}}
{{x->isUndefined}}
```

In most cases this data type (and appropriate method **isUndefined**) used to check variable initialization:

```smarty
{{* define macro with one argument *}}
{{macro hello(name)}}
    {{* in case if no argument passed, default value will be "anonymous" *}}
    Hello {{name->isUndefined ? 'anonymous' : name}}!
{{/macro}}

{{* call with an argument, result: Hello world! *}}
{{hello('world')}}

{{* call without an argument, result: Hello anonymous! *}}
{{hello()}}
```

Also **Undefined** is widely used by built-in functions to indicate that something went wrong and the value returned by the function is not valid, for example we can check if we can rely on the value returned by **loadText**, by checking it's type:

```smarty
{{var response = loadText('some-url')}}
{{if response->isString}}
    do something with response
{{elseif response->isUndefined}}
    file not found, or some other error occurred
{{/if}}
```

When converting to **String**, **Undefined** value is represented as an empty **String**:

```smarty
{{* implicit conversion *}}
<div>-{{undefinedValue}}-</div>
{{* explicit conversion *}}
<div>-{{undefined->toString}}-</div>
```

When converting to **Boolean**, **Undefined** value is represented as **false**:

```smarty
{{* implicit conversion *}}
<div>{{undefined ? 'true' : 'false'}}</div>
{{* explicit conversion *}}
<div>{{undefined->toBoolean}}</div>
```

When converting to **JSON**, **Undefined** value is represented as **null**, since **JSON** has no **Undefined** data type:

```smarty
undefined->toJSON = {{undefined->toJSON}}
```
