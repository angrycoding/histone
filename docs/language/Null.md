# Null

The value null is a Histone literal representing null or an "empty" value, i.e. no object value is present. It indicates that variable value is not known or empty and corresponds to the same JSON - data type. In order to initialize the value of null data type, you have to use special reserved word:

```smarty
{{* define variable with null value *}}
{{var nullValue = null}}
```

To check the value against **Null** data type, you can use special method **isNull**:

```smarty
{{* define variable with null value *}}
{{var nullValue = null}}
{{* check variable type using isNull, result: true *}}
{{nullValue->isNull}}
```

When converting to **String**, **Null** value is represented as an "null" string:

```smarty
{{* implicit conversion *}}
<div>{{null}}</div>
{{* explicit conversion *}}
<div>{{null->toString}}</div>
```

When converting to **Boolean**, **Null** value is represented as **false**:

```smarty
{{* implicit conversion *}}
<div>{{null ? 'true' : 'false'}}</div>
{{* explicit conversion *}}
<div>{{null->toBoolean}}</div>
```

When converting to **JSON**, **Null** value is represented as **null**:

```smarty
null->toJSON = {{null->toJSON}}
```
