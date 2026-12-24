# Boolean

Boolean data type expresses a truth value, corresponds to a similar JSON - type and can be true or false. Values of boolean data type defined using special reserved words:

```smarty
{{* using boolean data type *}}
{{var trueValue = true}}
{{var falseValue = false}}
```

To check the value against boolean data type, you can use the appropriate method isBoolean:

```smarty
{{* check data type using isBoolean *}}
{{true->isBoolean}}
{{false->isBoolean}}
```

When converting to string, boolean value is represented as "true" or "false":

```smarty
{{* implicit conversion *}}
<div>{{true}}</div>
<div>{{false}}</div>
{{* explicit conversion *}}
<div>{{true->toString}}</div>
<div>{{false->toString}}</div>
```

When converting to boolean (no matter implicit or explicit), boolean value is returned as is:

```smarty
{{* implicit conversion *}}
<div>{{true ? 'TRUE' : 'FALSE'}}</div>
{{* explicit conversion *}}
<div>{{false->toBoolean}}</div>
```

When converting to JSON, boolean value is represented as true or false:

```smarty
<div>true->toJSON = {{true->toJSON}}</div>
<div>false->toJSON = {{false->toJSON}}</div>
```
