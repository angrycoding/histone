# RegExp

Regular expressions are patterns used to match character combinations in strings. In Histone, regular expressions are also objects. These patterns are used with the exec and test methods of RegExp, and with the match, replace, search, and split methods of String. You construct a regular expression using a regular expression literal, as follows:

```smarty
{{var re = /ab+c/}}
```
