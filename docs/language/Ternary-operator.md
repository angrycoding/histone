# Ternary operator

Conditional operator that provides a shorter syntax for the if..then..else statement. The first operand is a boolean expression. If the expression is true then the value of the second operand is returned otherwise the value of the third operand is returned. Third operand can be omited:

```smarty
{{* ternary operator with three operands *}}
{{condition ? true : false}}
 
{{* ternary operator with two operands *}}
{{condition ? true}}
```

In the case of two operands, if expression is not true then the value will be undefined, ternary operator with two operands is equivalent to the following:

```smarty
{{* ternary operator with three operands *}}
{{condition ? true : undefined}}
```

Using short form for the ternary operator (with two operands) make sense only when we need a result if expression is true, and we don't care about the result in any other case.
