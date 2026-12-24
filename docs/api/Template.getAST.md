# Template.getAST

```javascript
Histone(...).getAST();
```

### Parameters

Method takes no parameters.

### Return value

Returns AST (Abstract Syntax Tree) representation of the template, used to construct the instance.

### Basic example

```javascript
// [ 29, [ 11, 2, 2 ] ]
console.info(Histone('{{2 * 2}}').getAST());
```
