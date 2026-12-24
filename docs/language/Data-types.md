# Data types

Histone is a loosely typed or a dynamic language, that means you don't have to declare the type of a variable ahead of time. The type will get determined automatically while the template is being processed. That also means that you can have the same variable as different types:

```smarty
{{* foo is Number now *}}
{{var foo = 42}}
{{* foo is String now *}}
{{var foo = "bar"}}
{{* foo is Boolean now *}}
{{var foo = true}}
```

Built-in Histone data types:

- [Base](../api/Histone.Base.md)
- [Undefined](Undefined.md)
- [Null](Null.md)
- [Boolean](Boolean.md)
- [Number](Number.md)
- [String](String.md)
- [RegExp](RegExp.md)
- [Array](Array.md)
- [Macro](Macro.md)
- [Date](../api/Histone.Date.md)
- [Global](../api/Histone.Global.md)
