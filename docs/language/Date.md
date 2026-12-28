# Date

Date with time, up to seconds, in the local time zone. Create it with [getDate](#current-date) or convert a number, a string or an array with [toDate](#convert-to-date).

Date is an [Array](Array.md) with keys `day`, `month`, `year`, `hour`, `minute` and `second`. Months are numbered from 1:

```smarty
{{var date = '24.12.2026'->toDate('D.M.Y')}}
{{date.year}} = 2026
{{date.month}} = 12
{{date->toJSON}} = {"day":24,"month":12,"year":2026,"hour":0,"minute":0,"second":0}
```

Following table describes methods registered for the Date object:

| Method | Description |
|---|---|
| [toString](#format) | Formats the date |
| [toDate](#offset) | Returns a new date with the offset applied |
| [set](#replace-a-part) | Returns a copy with the part of the date replaced |
| isDate | Always true |
| isLeapYear | Checks if the year is leap |
| toNumber | Number of milliseconds since January 1, 1970 |

## Current date

```php
getDate([offset])
```

Returns the current date, optionally with the [offset](#offset):

```smarty
Today is {{getDate->toString('D MMMM YYYY')}},
and tomorrow is {{getDate('+1D')->toString('WW')}}
```

## Convert to date

```php
String->toDate(format[, offset])
Array->toDate([offset])
Number->toDate([offset])
```

- **format** Letters `Y`, `M`, `D`, `h`, `m` and `s` mean the year, month, day, hour, minute and second, one letter for the whole number. All other characters must be the same as in the string.
- **offset** Optional [offset](#offset).

```smarty
{{'24.12.2026'->toDate('D.M.Y')->toString('YYYY-MM-DD')}} = 2026-12-24
{{'2026-12-24 18:30'->toDate('Y-M-D h:m')->toString('hhhh:mm')}} = 18:30
{{[year: 2026, month: 12, day: 24]->toDate->toString('YYYY-MM-DD')}} = 2026-12-24
```

Number is the amount of milliseconds since January 1, 1970, the same as in JavaScript.

Year is required, other parts are optional: `'2026-12'->toDate('Y-M')` is the first of December. If the string doesn't match the format, or there is no such date, the result is undefined:

```smarty
{{'31.02.2026'->toDate('D.M.Y')->isUndefined}} = true
{{'tomorrow'->toDate('D.M.Y')->isUndefined}} = true
```

## Offset

Offset is a string with one or more steps, which are applied from left to right:

| Step | Description |
|---|---|
| `+1D`, `-1D` | Add or subtract the given number of periods |
| `^D` | Go to the start of the period |
| `$D` | Go to the end of the period |

Periods are `Y` - year, `M` - month, `W` - week (starts on Monday), `D` - day, `h` - hour, `m` - minute, and `s` - second, which can only be added or subtracted.

```smarty
{{var date = '24.12.2026'->toDate('D.M.Y')}}
{{date->toDate('+1D')->toString('YYYY-MM-DD')}} = 2026-12-25
{{date->toDate('-2W')->toString('YYYY-MM-DD')}} = 2026-12-10
{{* the first and the last day of the month *}}
{{date->toDate('^M')->toString('YYYY-MM-DD')}} = 2026-12-01
{{date->toDate('$M')->toString('YYYY-MM-DD')}} = 2026-12-31
{{* Monday of the next week *}}
{{date->toDate('^W+1W')->toString('YYYY-MM-DD')}} = 2026-12-28
```

Be careful when you add months at the end of a long month. There is no February 31, so extra days go to March. To get the next month, go to its start first:

```smarty
{{var date = '31.01.2026'->toDate('D.M.Y')}}
{{date->toDate('+1M')->toString('YYYY-MM-DD')}} = 2026-03-03
{{date->toDate('^M+1M')->toString('YYYY-MM-DD')}} = 2026-02-01
{{* the last day of the next month *}}
{{date->toDate('^M+1M$M')->toString('YYYY-MM-DD')}} = 2026-02-28
```

## Format

```php
Date->toString([format])
```

| Format | Description | Example |
|---|---|---|
| `D`, `DD` | Day of the month | 5, 05 |
| `W`, `WW` | Day of the week | Tu, Tuesday |
| `M`, `MM` | Number of the month | 1, 01 |
| `MMM`, `MMMM` | Name of the month | Jan, January |
| `YYYY` | Year | 2027 |
| `h`, `hh` | Hour from 1 to 12 | 6, 06 |
| `hhh`, `hhhh` | Hour from 0 to 23 | 18, 18 |
| `m`, `mm` | Minute | 7, 07 |
| `s`, `ss` | Second | 9, 09 |
| `A`, `a` | AM or PM | PM, pm |

Everything else is printed as is. Names depend on the language, which is set by `Histone.setLanguage`. Without the format, the default one for the language is used.

```smarty
{{var date = '05.01.2027 18:07:09'->toDate('D.M.Y h:m:s')}}
{{date->toString('WW, D MMMM YYYY')}} = Tuesday, 5 January 2027
{{date->toString('DD.MM.YYYY hhhh:mm:ss')}} = 05.01.2027 18:07:09
{{date->toString('W, MMM D, h:mm A')}} = Tu, Jan 5, 6:07 PM
```

## Replace a part

```php
Date->set(value, part)
```

```smarty
{{var date = '24.12.2026'->toDate('D.M.Y')}}
{{date->set(1, 'day')->toString('YYYY-MM-DD')}} = 2026-12-01
{{* there is no such date *}}
{{date->set(32, 'day')->isUndefined}} = true
```

## Compare

```smarty
{{var from = '31.12.2025'->toDate('D.M.Y')}}
{{var to = '01.01.2026'->toDate('D.M.Y')}}
{{from < to}} = true
{{to < from}} = false
{{* number of days between two dates, rounded because of the daylight saving time *}}
{{((to->toNumber - from->toNumber) / 86400000)->toRound}} = 1
```

## See also

- [getDaysInMonth](global-getDaysInMonth.md) and [getDayOfWeek](global-getDayOfWeek.md)
- [Infinite calendar](https://angrycoding.github.io/histone/#calendar) in the playground
- [Histone.Date](../api/Histone.Date.md) in JavaScript API
