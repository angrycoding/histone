# Number→toFixed

Sets desired amount of digits after the decimal point.

```php
Number->toFixed([digits])
```

Basic usage:

```smarty
<div>{{12.123->toFixed(0)}} = 12</div>
<div>{{12.123->toFixed(1)}} = 12.1</div>
<div>{{12.123->toFixed(2)}} = 12.12</div>
<div>{{12.123->toFixed(3)}} = 12.123</div>
```

The result is a number, not a string, so zeros at the end are not added:

```smarty
<div>{{1.5->toFixed(2)}} = 1.5</div>
<div>{{2->toFixed(2)}} = 2</div>
```

To print prices, add the zeros with [padStart](Built-in-methods.md#string):

```smarty
{{macro money(value)}}
    {{var cents = (value * 100)->toRound}}
    {{var rest = cents % 100}}
    {{return ((cents - rest) / 100) + '.' + rest->toString->padStart(2, '0')}}
{{/macro}}
<div>{{money(1.5)}} = 1.50</div>
<div>{{money(2)}} = 2.00</div>
```
