---
name: histone
description: Write and render templates of Histone, the async template engine for JavaScript (npm package "histone", .tpl files). Use when the project depends on histone, or when you create, edit or debug its templates.
---

# Histone templates

Histone looks like Handlebars and JavaScript, but it is a different language. Most mistakes are not reported: the template just prints nothing. Always render the template and look at the result.

## When to use

- The project already depends on `histone`.
- The text needs asynchronous data (files, HTTP, database) requested by the template itself.
- Templates with real logic: e-mails, reports, configs, generated code.

Choose something else when:

- you need an interactive user interface: use a framework like React or Vue;
- people you don't trust write the templates: templates are not isolated, they can load resources and never end;
- you need automatic HTML escaping: Histone doesn't have it.

## Minimal example

ES module, Node.js 20+ or a browser. Works with `import`, `render` always returns a promise.

```javascript
import FS from 'node:fs/promises';
import Histone from 'histone';

// required for loadText, loadJSON and require, there is no default loader
Histone.setResourceLoader((uri) => FS.readFile(uri, 'utf8'));

// method that can be called from any template, async functions are awaited
Histone.register(Histone.Global.prototype, 'getUser', async (self, [id]) => {
    return { id, name: 'Ann <3' };
});

const template = Histone('Hello, {{getUser(this.id).name->htmlentities}}!');
// Hello, Ann &lt;3!
console.info(await template.render({ id: 5 }, Histone.R_STRING));
```

`Histone.R_STRING` guarantees a string. Without it `{{return ...}}` can produce any value, use `Histone.R_JS` to get it as JavaScript data.

## Syntax

Data passed to `render` is available as `this`.

```smarty
{{* comment *}}

{{var total = 0}}
{{var user = [name: 'Ann', tags: ['a', 'b']]}}

{{if user.name = 'Ann' && !user.age}}
    Ann
{{elseif user.age > 18}}
    adult
{{else}}
    unknown
{{/if}}

{{for tag in user.tags}}
    {{self.index}} of {{self.last}}: {{tag}}
{{else}}
    no tags
{{/for}}

{{for key:value in [a: 1, b: 2]}}{{key}}={{value}} {{/for}}

{{macro price(value, currency = '$')}}
    {{return currency + value}}
{{/macro}}
{{price(5)}}

{{var double = (x => x * 2)}}
{{[1, 2, 3]->filter(x => x > 1)->map(double)->join(', ')}}
```

Inside of a macro and a loop `self` is the information about the current call or iteration. `self.last` is the index of the last iteration, so the last one is `self.index = self.last`.

## Typical mistakes

| Wrong | Right | Result | Why |
|---|---|---|---|
| `[1, 2].length` | `[1, 2]->length` | `2` | Methods are called with `->`, dot only reads a key |
| `'a'.toUpperCase()` | `'a'->toUpperCase` | `A` | The same, parentheses are optional without arguments |
| `1 == 1` | `1 = 1` | `true` | One `=` compares, there is no `==` and `===` |
| `[1, 2][-1]` | `[1, 2]->last` | `2` | No negative indexes |
| `{a: 5}.a` | `[a: 5].a` | `5` | Arrays and objects are both written in square brackets |
| `undefined ?? 'x'` | `undefined \|\| 'x'` | `x` | There is no `??` and `?.`, missing keys give undefined and don't throw |
| `'<b>'` | `'<b>'->htmlentities` | `&lt;b&gt;` | Output is never escaped |
| `[1, 2]` | `[1, 2]->join(', ')` | `1, 2` | Array is printed with spaces between the items |

Also remember:

- **Data must be plain.** Functions and promises inside of the data print nothing. Await them before `render`, or make a method with `Histone.register`.
- **`this` is required.** `{{name}}` is a variable, `{{this.name}}` is the data.
- **Blocks have their own variables.** `{{var i = i + 1}}` in a loop doesn't change `i` outside of it. Use `->reduce`, `->length` or `self.index`.
- **`{{x = 1}}` is not an assignment**, it prints true or false. Use `{{var x = 1}}`.
- **Strings are compared by length** with `<` and `>`: `'b' < 'aa'` is true. `=` compares the contents.
- **`null` is printed as "null"**, undefined is printed as an empty string.
- **`toFixed` doesn't add zeros:** `1.5->toFixed(2)` is 1.5. Macro for prices: https://github.com/angrycoding/histone/blob/master/docs/language/Number-toFixed.md
- **Empty array is true** in conditions, use `->length`.
- **No `{{#if}}`, `{{#each}}`, `{{> partial}}`**, and no `//` comments. For partials use `{{require('partial.tpl', data)}}`.
- **Resources are cached.** Call `Histone.clearCache()` when files change, or turn it off with `Histone.setCache(false)`.
- **No callbacks.** Examples with `render(result => ...)` are for version 5 and older.

## Methods

- Any value: `isUndefined isNull isBoolean isNumber isString isRegExp isArray isDate isMacro toString toBoolean toJSON toArray toMacro`
- Number: `isInt isFloat toAbs toFloor toCeil toRound toFixed toChar toDate`
- String: `length toLowerCase toUpperCase toNumber htmlentities split slice trim trimStart trimEnd replace includes startsWith endsWith indexOf lastIndexOf repeat padStart padEnd reverse charCodeAt toDate eval`
- RegExp: `test`
- Array: `length keys values first last has set join slice chunk map filter some every find reduce group sort reverse flip shuffle toDate`
- Date: `toString set isLeapYear toNumber`
- Macro: `call bind extend`
- Global functions: `getMin getMax range getRand getUniqueId getDate getDaysInMonth getDayOfWeek getMonthNameShort getMonthNameLong getWeekDayNameShort getWeekDayNameLong resolveURI getBaseURI loadText loadJSON require wait`

There are no other built-in methods: unknown ones print nothing. Arguments and examples: https://github.com/angrycoding/histone/blob/master/docs/language/Built-in-methods.md

Dates: `getDate('+1D')->toString('YYYY-MM-DD')`, formats and offsets: https://github.com/angrycoding/histone/blob/master/docs/language/Date.md

## Check the result

Syntax errors are thrown by `Histone(source, uri)` as `HistoneSyntaxError` with `lineNumber`. Everything else has to be checked by rendering:

```javascript
import Histone from 'histone';

const source = '{{for item in this.items}}{{item.name}} {{/for}}';
const output = await Histone(source, 'list.tpl').render({ items: [{ name: 'A' }, { name: 'B' }] }, Histone.R_STRING);
// A B
console.info(output);
```

If something is missing in the output, print the value to see what it is: `{{this.items->toJSON}}`.
