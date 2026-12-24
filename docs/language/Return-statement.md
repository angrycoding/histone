# Return statement

The return statement ends block execution and specifies a value to be returned to the caller, there are two ways to use it, short syntax is:

```smarty
{{return expression}}
```

and extended syntax is:

```smarty
{{return}}
   statements
{{/return}}
```

When a return statement is called in a block, the execution of this block is stopped, given value is returned to the block caller.
