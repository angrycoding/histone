# global→getDaysInMonth

Returns the number of days in the specified month and year (interprets month and year as the month and year of the Gregorian calendar).

```php
global->getDaysInMonth(year, month)
```

Basic usage:

```smarty
{{* result: 31 *}}
{{getDaysInMonth(2012, 12)}}
 
{{* result: 29 *}}
{{getDaysInMonth(2012, 2)}}
 
{{* number of days in November 1963 *}}
{{for day in range(1, getDaysInMonth(1963, 11))}}
    {{day}}
{{/for}}
```
