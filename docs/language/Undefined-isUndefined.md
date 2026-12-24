# Undefined→isUndefined

Always returns **true** for **Undefined** values.

```smarty
{{undefined->isUndefined}}
```

For the values of other types, never returns **true**:

```smarty
<div>{{UNDEFINED_VALUE->isUndefined}} = true</div>
<div>{{'STRING_VALUE'->isUndefined}} = false</div>
```
