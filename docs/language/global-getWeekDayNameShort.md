# global→getWeekDayNameShort

Returns weekday name of a specified day of the week, represented as short string.

```php
global->getWeekDayNameShort(day)
```

Basic usage:

```smarty
{{for day in range(1, 7)}}
    {{getWeekDayNameShort(day)}}
{{/for}}
```
