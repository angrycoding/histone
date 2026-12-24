# global→getMonthNameShort

Returns month name of a specified month number, represented as short string.

```php
global->getMonthNameShort(month)
```

Basic usage:

```smarty
{{for month in range(1, 12)}}
    {{getMonthNameShort(month)}}
{{/for}}
```
