# global→getWeekDayNameLong

Returns weekday name of a specified day of the week, represented as long string.

```php
global->getWeekDayNameLong(day)
```

Basic usage:

```smarty
{{for day in range(1, 7)}}
    {{getWeekDayNameLong(day)}}
{{/for}}
```
