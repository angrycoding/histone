# Built-in methods

Every example in this table is checked by the tests: the result is what `->toJSON` prints for the expression.

## Any value

| Method | Description | Example | Result |
|---|---|---|---|
| isUndefined, isNull, isBoolean, isNumber, isString, isRegExp, isArray, isDate, isMacro | Check the data type | `'abc'->isString` | `true` |
| toString | Converts to string | `[1, 2]->toString` | `"1 2"` |
| toBoolean | Converts to boolean | `''->toBoolean` | `false` |
| toJSON | Converts to JSON | `[1, 2]->toJSON` | `"[1,2]"` |
| toArray | Wraps the value into an array, arrays are returned as is | `5->toArray` | `[5]` |
| toMacro | Creates a macro that returns the value | `5->toMacro()()` | `5` |
| hasMethod | Checks if the method exists | `'abc'->hasMethod('length')` | `true` |
| getMethod | Returns the method as a macro | `'string'->getMethod('slice')(1, 3)` | `"tri"` |

## Boolean

| Method | Description | Example | Result |
|---|---|---|---|
| toNumber | 1 for true, 0 for false | `true->toNumber` | `1` |

## Number

| Method | Description | Example | Result |
|---|---|---|---|
| [isInt](Number-isInt.md) | Checks if the value is integer | `5->isInt` | `true` |
| [isFloat](Number-isFloat.md) | Checks if the value has fractional part | `5.5->isFloat` | `true` |
| [toAbs](Number-toAbs.md) | Absolute value | `(-5)->toAbs` | `5` |
| [toFloor](Number-toFloor.md) | Rounds down | `5.7->toFloor` | `5` |
| [toCeil](Number-toCeil.md) | Rounds up | `5.2->toCeil` | `6` |
| [toRound](Number-toRound.md) | Rounds to the nearest integer | `5.5->toRound` | `6` |
| [toFixed](Number-toFixed.md) | Rounds to the given number of digits after the decimal point, doesn't add zeros | `3.14159->toFixed(2)` | `3.14` |
| [toChar](Number-toChar.md) | Character with the given code | `65->toChar` | `"A"` |
| [toDate](Date.md#convert-to-date) | Date from the number of milliseconds since January 1, 1970, takes optional offset | `0->toDate->isDate` | `true` |

## String

| Method | Description | Example | Result |
|---|---|---|---|
| length | Number of characters | `'abc'->length` | `3` |
| [toLowerCase](String-toLowerCase.md) | Converts to lower case | `'ABC'->toLowerCase` | `"abc"` |
| [toUpperCase](String-toUpperCase.md) | Converts to upper case | `'abc'->toUpperCase` | `"ABC"` |
| [toNumber](String-toNumber.md) | Converts to number, returns undefined if it's impossible | `'0x10'->toNumber` | `16` |
| htmlentities | Escapes HTML, use it for everything that comes from the user | `'<b>'->htmlentities` | `"&lt;b&gt;"` |
| split | Splits by string or regular expression | `'a1b2c'->split(/[0-9]/)` | `["a","b","c"]` |
| slice | Part of the string: start and length, negative start counts from the end | `'string'->slice(1, 3)` | `"tri"` |
| strip, trim | Removes given characters (whitespace by default) from both sides | `'xxaxx'->strip('x')` | `"a"` |
| stripStart, trimStart | Same, but only from the start | `'xax'->stripStart('x')` | `"ax"` |
| stripEnd, trimEnd | Same, but only from the end | `'xax'->stripEnd('x')` | `"xa"` |
| replace | Replaces all occurrences of the string or matches of the regular expression. Replacement is a string or a macro | `'aba'->replace(/a/g, x => x + '!')` | `"a!ba!"` |
| includes, contains | Checks if the string contains the fragment, second argument is the start position | `'abc'->includes('b')` | `true` |
| startsWith | Checks the beginning of the string | `'abc'->startsWith('ab')` | `true` |
| endsWith | Checks the end of the string | `'abc'->endsWith('bc')` | `true` |
| indexOf | Position of the first occurrence or -1 | `'abcb'->indexOf('b')` | `1` |
| lastIndexOf | Position of the last occurrence or -1 | `'abcb'->lastIndexOf('b')` | `3` |
| repeat | Repeats the string | `'ab'->repeat(3)` | `"ababab"` |
| padStart | Pads from the start up to the given length | `'5'->padStart(3, '0')` | `"005"` |
| padEnd | Pads from the end up to the given length | `'5'->padEnd(3, '0')` | `"500"` |
| reverse | Reverses the string | `'abc'->reverse` | `"cba"` |
| charCodeAt | Code of the character | `'abc'->charCodeAt(0)` | `97` |
| [toDate](Date.md#convert-to-date) | Parses the date, format consists of Y, M, D, h, m and s | `'24.12.2026'->toDate('D.M.Y')->toString('YYYY-MM-DD')` | `"2026-12-24"` |
| eval | Renders the string as a template, argument is the value of this | `'{{this.a * 2}}'->eval([a: 5])` | `"10"` |

## RegExp

| Method | Description | Example | Result |
|---|---|---|---|
| [test](RegExp-test.md) | Checks if the string matches | `/^[a-z]+$/->test('abc')` | `true` |

## Array

| Method | Description | Example | Result |
|---|---|---|---|
| length | Number of items | `[1, 2, 3]->length` | `3` |
| [keys](Array-keys.md) | Array of keys | `[a: 1, b: 2]->keys` | `["a","b"]` |
| [values](Array-values.md) | Array of values | `[a: 1, b: 2]->values` | `[1,2]` |
| first | First item | `[5, 6]->first` | `5` |
| last | Last item | `[5, 6]->last` | `6` |
| has | Checks if the key exists | `[a: 1]->has('a')` | `true` |
| set | Returns a copy with the value added or replaced: value and optional key | `[a: 1]->set(2, 'b')` | `{"a":1,"b":2}` |
| [join](Array-join.md) | Joins the values into a string | `[1, 2, 3]->join('-')` | `"1-2-3"` |
| [slice](Array-slice.md) | Part of the array: start and length | `[1, 2, 3, 4]->slice(1, 2)` | `[2,3]` |
| [chunk](Array-chunk.md) | Splits into arrays of the given size | `[1, 2, 3]->chunk(2)` | `[[1,2],[3]]` |
| [map](Array-map.md) | Applies the macro to every item | `[1, 2, 3]->map(x => x * 10)` | `[10,20,30]` |
| [filter](Array-filter.md) | Keeps the items for which the macro returns true | `[1, 2, 3]->filter(x => x > 1)` | `[2,3]` |
| [some](Array-some.md) | Checks if the macro returns true for at least one item | `[1, 2, 3]->some(x => x > 2)` | `true` |
| [every](Array-every.md) | Checks if the macro returns true for all items | `[1, 2, 3]->every(x => x > 2)` | `false` |
| find | First item for which the macro returns true, or its key if the second argument is true | `[1, 2, 3]->find(x => x > 1)` | `2` |
| reduce | Reduces the array to a single value, second argument is the initial value | `[1, 2, 3]->reduce((sum, x) => sum + x, 10)` | `16` |
| group | Groups the items by the result of the macro | `[1, 2, 3]->group(x => x % 2 ? 'odd' : 'even')` | `{"odd":[1,3],"even":[2]}` |
| sort | Sorts by string representation, or using the macro that returns true if two values must be swapped | `[3, 1, 2]->sort((a, b) => a < b)` | `[3,2,1]` |
| reverse | Reverses the order | `[1, 2, 3]->reverse` | `[3,2,1]` |
| flip | Swaps keys and values | `['a', 'b']->flip` | `{"a":"0","b":"1"}` |
| shuffle | Random order | `[1, 2, 3]->shuffle->length` | `3` |
| [toDate](Date.md#convert-to-date) | Date from the array with year, month, day, hour, minute and second, takes optional offset | `[year: 2026, month: 12, day: 24]->toDate('+1M')->toString('YYYY-MM-DD')` | `"2027-01-24"` |

## Date

| Method | Description | Example | Result |
|---|---|---|---|
| [toString](Date.md#format) | Formats the date: D, DD - day, W, WW - day of week, M, MM, MMM, MMMM - month, YYYY - year, h, hh - 12 hours, hhh, hhhh - 24 hours, m, mm - minutes, s, ss - seconds, A, a - AM / PM | `[year: 2026, month: 12, day: 24]->toDate->toString('WW, D MMMM YYYY')` | `"Thursday, 24 December 2026"` |
| [set](Date.md#replace-a-part) | Returns a copy with the part of the date replaced | `[year: 2026, month: 12, day: 24]->toDate->set(1, 'day')->toString('DD.MM.YYYY')` | `"01.12.2026"` |
| isLeapYear | Checks if the year is leap | `[year: 2026, month: 12, day: 24]->toDate->isLeapYear` | `false` |
| toNumber | Number of milliseconds since January 1, 1970 | `0->toDate->toNumber` | `0` |

## Macro

| Method | Description | Example | Result |
|---|---|---|---|
| [call](Macro-call.md) | Calls the macro, arrays are expanded into the list of arguments | `((a, b) => a + b)->call([1, 2])` | `3` |
| [bind](Macro-bind.md) | Creates a macro with predefined first arguments | `((a, b) => a + b)->bind(1)(2)` | `3` |
| [extend](Macro-extend.md) | Creates a macro with properties | `(=> 1)->extend([a: 5]).a` | `5` |

## Global

| Method | Description | Example | Result |
|---|---|---|---|
| getMin | The smallest number, arrays are expanded | `getMin(3, [1, 2])` | `1` |
| getMax | The biggest number, arrays are expanded | `getMax(3, [1, 2])` | `3` |
| [range](global-range.md) | Array of numbers | `range(1, 3)` | `[1,2,3]` |
| getRand, getSafeRand | Random integer between two numbers | `getRand(5, 5)` | `5` |
| [getUniqueId](global-getUniqueId.md), getSafeUniqueId | Random identifier | `getUniqueId->length` | `36` |
| [getDate](Date.md#current-date) | Current date with optional [offset](Date.md#offset): +1D, -2M, ^Y (start of the year), $M (end of the month) and so on | `getDate('+1D')->isDate` | `true` |
| [getDaysInMonth](global-getDaysInMonth.md) | Number of days in the month | `getDaysInMonth(2024, 2)` | `29` |
| [getDayOfWeek](global-getDayOfWeek.md) | Day of week from 1 (Monday) to 7 | `getDayOfWeek(2026, 12, 24)` | `4` |
| [getMonthNameShort](global-getMonthNameShort.md) | Short name of the month | `getMonthNameShort(12)` | `"Dec"` |
| [getMonthNameLong](global-getMonthNameLong.md) | Name of the month | `getMonthNameLong(12)` | `"December"` |
| [getWeekDayNameShort](global-getWeekDayNameShort.md) | Short name of the day | `getWeekDayNameShort(4)` | `"Th"` |
| [getWeekDayNameLong](global-getWeekDayNameLong.md) | Name of the day | `getWeekDayNameLong(4)` | `"Thursday"` |
| [resolveURI](global-resolveURI.md) | Resolves relative URI | `resolveURI('b.tpl', 'http://host/a.tpl')` | `"http://host/b.tpl"` |
| [getBaseURI](global-getBaseURI.md) | URI of the current template |  |  |
| loadText | Loads the text. Second argument is an array with method, data and cache |  |  |
| loadJSON | Loads and parses JSON |  |  |
| require | Loads and renders the template, second argument is the value of this |  |  |
| wait | Waits for the given number of milliseconds and calls the macro | `wait(1, => 'done')` | `"done"` |
| message | Prints arguments to the console |  |  |
