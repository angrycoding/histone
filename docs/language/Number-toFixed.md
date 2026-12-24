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
