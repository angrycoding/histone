# Number

Integer and real numbers are represented using number data type. Numbers are specified in decimal, hexadecimal or binary notation and optionally prefixed by a minus sign (unary plus is not supported):

```smarty
{{* integer numbers *}}
{{1234}}
{{-123}}
{{* using hexadecimal notation *}}
{{0x2A}}
{{-0x42}}
{{* using binary notation *}}
{{0b101010}}
{{0b01000010}}
```

Real numbers can be defined as following:

```smarty
{{* real numbers *}}
{{1.234}}
{{.314}}
{{32E3}}
{{1.93e2}}
{{3.291E+5}}
{{23.11e-7}}
```

All numbers are objects, it means that:

- numbers can be used as operands for some operators (addition, subtraction, multiplication and so on)
- numbers can have special predefined methods (isInt and isFloat for example), that you can call using "->" operator

```smarty
{{* multiplication example *}}
{{3.14 * 100}}
{{* check if the number is integer *}}
{{134->isInt}}
{{* check if the number is float *}}
{{0.14->isFloat}}
```

To check the value against number data type, you can use special method isNumber that returns true in case if the value is a number and false in any other case:

```smarty
{{12.134E-4->isNumber}}
{{"foobar"->isNumber}}
{{* define variable and initialize it with number *}}
{{var numValue = 3.14}}
{{* check variable type, result: true *}}
{{numValue->isNumber}}
```

Use toString method to get a string representation of the value:

```smarty
{{* implicit conversion *}}
<div>{{10}}</div>
<div>{{-30}}</div>
{{* explicit conversion *}}
<div>{{10E3->toString}}</div>
<div>{{10E-3->toString}}</div>
```

When converting to boolean, true is returned for any non-zero value and false in any other case:

```smarty
{{* implicit conversion *}}
<div>{{1 ? true : false}} = true</div>
<div>{{0 ? true : false}} = false</div>
{{* explicit conversion *}}
<div>{{1->toBoolean}} = true</div>
<div>{{0.00001->toBoolean}} = true</div>
<div>{{0->toBoolean}} = false</div>
<div>{{0.0->toBoolean}} = false</div>
```

Use toJSON method to get a JSON representation of the value:

```smarty
<div>10->toJSON = {{10->toJSON}}</div>
<div>3.14->toJSON = {{3.14->toJSON}}</div>
```

Following table describes all methods registered for the Number object:

| Method | Description |
|---|---|
| [isInt](Number-isInt.md) | Returns true if the value is integer, returns false in any other case |
| [isFloat](Number-isFloat.md) | Returns true if the value is float, returns false in any other case |
| [toAbs](Number-toAbs.md) | Returns the absolute value of a number |
| [toFloor](Number-toFloor.md) | Rounds the value downwards to the nearest integer |
| [toCeil](Number-toCeil.md) | Rounds the value upwards to the nearest integer |
| [toRound](Number-toRound.md) | Rounds the value to the nearest integer |
| [toChar](Number-toChar.md) | Converts number to the appropriate character (value is used as character code) |
| [toFixed](Number-toFixed.md) | Sets desired amount of digits after the decimal point |
