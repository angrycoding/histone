# global→getMonthNameLong

Returns month name of a specified month number, represented as long string.

```php
global->getMonthNameLong(month)
```

Basic usage:

```smarty
{{for month in range(1, 12)}}
    {{getMonthNameLong(month)}}
{{/for}}
```
