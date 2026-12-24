# Property accessors

Property accessors provide access to an object's properties by using the dot notation or the bracket notation.

```php
object.propertyName
object[expression]
```

In case of dot notation, property must be a valid Histone identifier, i.e. a sequence of alphanumerical characters, also including the underscore ("_") and dollar sign ("$"), that cannot start with a number. For example, object.$1 is valid, while object.1 is not:

```smarty
{{[foo: 'bar'].foo}}
```

In case of bracket notation property must be any valid Histone expression, this does the exact same thing as the previous example:

```smarty
{{[foo: 'bar']['foo']}}
```

Different notations can be used in various combinations, both following expressions produce equivalent results:

```smarty
{{[foo: [bar: 'foo-bar']].foo['bar']}}
{{[foo: [bar: 'foo-bar']]['foo'].bar}}
```

Note that you can't access object's methods using property accessors (like this happens in JavaScript):

```smarty
{{'string'.size}}
```

The above expression will return Undefined, since there is no "size" property in the "string" object, in order to call object's methods you have to use [method call operator](Method-call-operator.md).
