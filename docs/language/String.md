# String

A string literal is zero or more characters enclosed in double (") or single (') quotation marks. A string must be delimited by quotation marks of the same type, that is, either both single quotation marks or both double quotation marks. The following are examples of string literals:

```smarty
{{"foo"}}
{{'bar'}}
{{"1234"}}
{{"one line \n another line"}}
{{"John's cat"}}
```

Besides regular characters, string can contain so called special control sequences, that is used to output special characters:

| Character | Meaning |
|---|---|
| \b | backspace (BS or 0x08 (8) in ASCII) |
| \f | form feed (FF or 0x0C (12) in ASCII) |
| \n | line feed (LF or 0x0A (10) in ASCII) |
| \r | carriage return (CR or 0x0D (13) in ASCII) |
| \t | horizontal tab (HT or 0x09 (9) in ASCII) |
| \v | vertical tab (VT or 0x0B (11) in ASCII) |
| ' | single quote (only necessary to escape in case if the string is enclosed in single quotes) |
| " | double quote (only necessary to escape in case if the string is enclosed in double quotes) |
| \ | backslash character |
| \xXX | Latin-1 character, that is represented as two hexadecimal digits XX |
| \uXXXX | Unicode - character, that is represented as four hexadecimal digits XXXX |

```smarty
{{* example of using control sequences *}}
{{"hello\nworld"}}
{{"hello\u00BF"}}
{{"hello\x21"}}
```

For access to individual string characters, you can use "[]" operator:

```smarty
{{* character with index 2: "r" *}}
{{"string"[2]}}
```

Negative indexes retrieves characters starting from the end of the string:

```smarty
{{* character with index -2: "n" *}}
{{"string"[-2]}}
{{* get string character and it's toUpperCase method, result: "G" *}}
{{"string"[-1]->toUpperCase}}
```

All strings are objects, it means that:

- strings can be used as operands for some operators (string concatenation using "+" operator for example)
- strings can have special predefined methods (toLowerCase and toUpperCase for example), that you can call using "->" operator

```smarty
{{* string concatenation example *}}
{{"string1" + " " + "string2"}}
{{* getting string length *}}
{{"string"->length}}
{{* convert string to upper case *}}
{{"string"->toUpperCase}}
```

This method can be used with string literals (character sequences enclosed in the quotes) as well as with the variables:

```smarty
{{var string = "string"}}
{{var notString = [1, 2, 3]}}
{{* variable: "string" is string, result: true *}}
{{string->isString}}
{{* variable: "notString" is array, result: false *}}
{{notString->isString}}
```

To check the value against string data type, you can use special method isString that returns true in case if the value is a string and false in any other case:

```smarty
{{* true is not a string, result: false *}}
{{true->isString}}
{{* 0.344445454 is not a string, result: false *}}
{{0.344445454->isString}}
{{* "foobar" is string, result: true *}}
{{"foobar"->isString}}
```

When converting to boolean, true is returned for any non-empty string and false in any other case:

```smarty
{{* implicit conversion *}}
<div>{{"string" ? true : false}} = true</div>
<div>{{"" ? true : false}} = false</div>
{{* explicit conversion *}}
<div>{{"string"->toBoolean}} = true</div>
<div>{{"  "->toBoolean}} = true</div>
<div>{{""->toBoolean}} = false</div>
```

When converting to string (no matter implicit or explicit), string value is returned as is:

```smarty
{{* implicit conversion *}}
<div>{{"string"}}</div>
{{* explicit conversion *}}
<div>{{"string"->toString}}</div>
```

Use toJSON method to get a JSON representation of the value:

```smarty
<div>"string"->toJSON = {{"string"->toJSON}}</div>
<div>""->toJSON = {{""->toJSON}}</div>
```

All methods registered for the String object are listed in [Built-in methods](Built-in-methods.md#string).
