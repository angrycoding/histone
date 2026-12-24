# Logical operators

Histone supports following logical operators:

- Logical "OR" - retrieves first operand value, if (after casting to boolean) it's true, retrieves second operand value in any other case.
- Logical "AND" - retrieves first operand value, if (after casting to boolean) it's false, retrieves second operand value in any other case.
- Logical "NOT" - retrieves false, if (after casting to boolean) it's true, retrieves true in any other case.

```smarty
{{* logical "OR", result: 10 *}}
{{10 || false}}
 
{{* logical "AND", result: 10 *}}
{{true && 10}}
 
{{* logical "NOT", result: true *}}
{{!false}}
```

Logical operators can take operands of any data type, but before performing appropriate logical operation both operands will be casted to boolean data type, using following rules:

- If operand value is boolean, then the value is used "as is".
- If operand value is number, then type casting result will be true only if the operand value is not equals to zero, in any other case type casting result will be false.
- If operand value is string, then type casting result will be true only in case if the string length is not zero, in any other case type casting result will be false.
- If operand is map, then type casting result will be true in any case.

```smarty
{{* values used for testing *}}
{{var values = [
    undefined,
    null,
    true,
    false,
    0,
    10,
    "",
    "string",
    [],
    [1],
    [foo: 'bar']
]}}

{{* displays results of applying operator "not" for the values of every data type *}}
{{for value in values}}
    <div>
        <strong>!{{value->toJSON}}</strong>
        <span> = {{(!value)->toJSON}}</span>
    </div>
{{/for}}

{{* displays results of applying operator "or" for the values of every data type *}}
{{for op1 in values}}
    {{for op2 in range(0, self.last)}}
        {{var op2 = values[op2]}}
        <div>
            <strong>{{op1->toJSON}} || {{op2->toJSON}}</strong>
            <span> = {{(op1 || op2)->toJSON}}</span>
        </div>
    {{/for}}
{{/for}}

{{* displays results of applying operator "and" for the values of every data type *}}
{{for op1 in values}}
    {{for op2 in range(0, self.last)}}
        {{var op2 = values[op2]}}
        <div>
            <strong>{{op1->toJSON}} && {{op2->toJSON}}</strong>
            <span> = {{(op1 && op2)->toJSON}}</span>
        </div>
    {{/for}}
{{/for}}
```
