# global→getDayOfWeek

Returns the day of the week for the specified year, month and day.

```php
global->getDayOfWeek(year, month, day)
```

Basic usage:

```smarty
{{* 11 July 2012: Wednesday *}}
{{getDayOfWeek(2012, 7, 11)}}
 
{{* 22 November 1963: Friday *}}
{{getDayOfWeek(1963, 11, 22)}}
 
{{* 25 July 1985: Thursday *}}
{{getDayOfWeek(1985, 7, 25)}}
```
