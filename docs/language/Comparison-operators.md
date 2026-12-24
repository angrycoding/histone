# Comparison operators

Histone supports following comparison operators:

- Equals (=) - compares operands and returns true in case if they are equal.
- Not equals (!=) - compares operands and returns true in case if they are not equal.
- More than (>) - compares operands and returns true only in case if the first operand value is more than the value of the second operand.
- Less than (<) - compares operands and returns true only in case if the first operand value is less than the value of the second operand.
- More or equals (>=) - compares operands and returns true only in case if the first operand value is more or equals than the value of the second operand.
- Less or equals (<=) - compares operands and returns true only in case if the first operand value is less or equals than the value of the second operand.

```smarty
{{* "equals" operator *}}
{{10 = 10}}
 
{{* "not equals" operator *}}
{{10 = 20}}
 
{{* "more than" operator *}}
{{10 > 5}}
 
{{* "less than" operator *}}
{{30 < 100}}
 
{{* "more or equals" operator *}}
{{300 >= 270}}
 
{{* "less or equals" operator *}}
{{180 <= 180}}
```

Comparison operators can take operands of number or string data types, operators: ">", "<", ">=", "<=" using following rules while calculating the result:

- If both operands are numbers, then we do arithmetical comparison of two numbers.
- If both operands are strings, then we compare lengths of those strings.
- If one of the operands, is string that can be converted to number (numeric string), and another is - number, then the string is converted to number, and we do arithmetical comparison of two numbers.
- If operands have different types (not listed above), then both operands converted to boolean and we compare booleans.

When comparing values using "=" and "!=" operators following rules applies:

- If both operands are numbers, then we do arithmetical comparison of two numbers.
- If both operands are strings then we compare those strings.
- If one of the operands, is string that can be converted to number (numeric string), and another is number, then the string is converted to number, and we do arithmetical comparison of two numbers.
- If operands have different types (not listed above), then both operands converted to boolean and we compare booleans.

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

{{* operators used for testing *}}
{{var operators = ['=', '!=', '>', '<', '>=', '<=']}}

{{* print results of comparison *}}
{{for operator in operators}}
    {{for op1 in values}}
        {{for op2 in values}}
            <div>
                <strong>{{op1->toJSON}} {{operator}} {{op2->toJSON}}</strong>
                {{if operator = '='}}
                    <span> = {{(op1 = op2)->toJSON}}</span>
                {{elseif operator = '!='}}
                    <span> = {{(op1 != op2)->toJSON}}</span>
                {{elseif operator = '>'}}
                    <span> = {{(op1 > op2)->toJSON}}</span>
                {{elseif operator = '<'}}
                    <span> = {{(op1 < op2)->toJSON}}</span>
                {{elseif operator = '>='}}
                    <span> = {{(op1 >= op2)->toJSON}}</span>
                {{elseif operator = '<='}}
                    <span> = {{(op1 <= op2)->toJSON}}</span>
                {{/if}}
            </div>
        {{/for}}
    {{/for}}
{{/for}}
```
