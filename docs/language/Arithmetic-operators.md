# Arithmetic operators

Language supports following arithmetic operators:

- Addition (+)
- Subtraction (-)
- Multiplication (*)
- Division (/)
- Modulus / division remainder (%)
- Unary minus

```smarty
{{* addition *}}
10 + 2 = {{10 + 2}}
 
{{* subtraction *}}
10 - 2 = {{10 - 2}}
 
{{* multiplication *}}
10 * 2 = {{10 * 2}}
 
{{* division *}}
10 / 2 = {{10 / 2}}
 
{{* division remainder *}}
10 mod 2 = {{10 % 2}}
 
{{* unary minus *}}
{{-10}}
```

Following arithmetic operators works with number operands, in case if one of the operands is not a number (or not a numeric string, that can be converted to number), result will be undefined:

```smarty
{{* string - number, result: 8 *}}
{{"10" - 2}}
 
{{* string - number, result: undefined *}}
{{"x10" - 2}}
 
{{* string * number, result: 20 *}}
{{"10" * 2}}
 
{{* string * number, result: undefined *}}
{{"x10" * 2}}
 
{{* string / number, result: 5 *}}
{{"10" / 2}}
 
{{* string / number, result: undefined *}}
{{"x10" / 2}}
 
{{* string mod number, result: 1 *}}
{{"10" % 3}}
 
{{* string mod number, result: undefined *}}
{{"x10" % 3}}
 
{{* -string, result: -10 *}}
{{-"10"}}
 
{{* -string, result: undefined *}}
{{-"x10"}}
```

Addition operator works a little bit different:

- If both operands are numbers, then perform arithmetic addition
- If one or both operands are strings, then second operand (it doesn't matter what type it has) converted to string and perform string concatenation.
- If both operands are maps then perform map concatenation.

```smarty
{{* string concatenation, result: "102" *}}
{{"10" + 2}}
 
{{* string concatenation, result: "10-bar" *}}
{{10 + "-bar"}}
 
{{* string concatenation, result: "foo-bar" *}}
{{"foo-" + "bar"}}
 
{{* string concatenation, result: "foo-true" *}}
{{"foo-" + true}}
 
{{* string concatenation, result: "foo-null" *}}
{{"foo-" + null}}
 
{{* map concatenation, result: [1, 2, 3, 4] *}}
{{[1, 2] + [3, 4]}}
 
{{* map concatenation, result: [3, 4, 1, 2] *}}
{{[3, 4] + [1, 2]}}
 
{{* map concatenation, result: [foo: 'bar', x: 'yyy'] *}}
{{[foo: 'bar'] + [x: 'yyy']}}
 
{{* map concatenation, result: [0: 1, 1: 2, x: 'yyy'] *}}
{{[1, 2] + [x: 'yyy']}}
 
{{* map concatenation, result: [x: 'yyy', 0: 1, 1: 2] *}}
{{[x: 'yyy'] + [1, 2]}}
```

In case of arithmetic operators, it's important to know that controlling type of the operands is developer's job because there is no run - time exceptions, so arithmetic operation performed with incorrect operands (for example division by zero or string with array multiplication) will just return undefined:

```smarty
{{* division by zero, result: undefined *}}
{{10 / 0}}
 
{{* multiply string with array, result: undefined *}}
{{'string' * [foo: 'bar']}}
 
{{* add true to 3.14, result: undefined *}}
{{true + 3.14}}
```
