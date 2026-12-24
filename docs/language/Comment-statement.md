# Comment statement

Template comments have to be enclosed in {{* *}} separators:

```smarty
{{* this is comment *}}
```

Comments will not be outputed in the result (in contrast to ) and used only for internal purposes, for example:

```smarty
<!DOCTYPE HTML>
<html>
    <head>
        {{* this comment will not be outputed into result *}}
        <title>{{title}}</title>
    </head>
    <body>
        {{* another single - line comment *}}
        <!-- HTML - comment -->
        {{*
            Multiline comment that will
            not be outputed into result
        *}}
    </body>
</html>
```

Nested comments are not supported, so following example will output "*}}":

```smarty
{{* {{* nested comments are not supported *}} *}}
```
