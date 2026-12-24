# Method call operator

Histone introduces special "->" operator used for calling object's methods, generally speaking, method call operator combines obtaining a reference to a method and calling obtained method in a single piece. In JavaScript (and many other programming languages), there is no difference between obtaining a property value and a reference to a method (both can be done using "." and "[]" operators), in Histone, there is no such thing as method reference, the only thing you can do with object's method - is to call it using call operator:

```smarty
{{* obtains string length *}}
{{'string'->length}}
```

This is done for making a clear separation between accessing a property and calling a method, using "->" operator in the following example makes clear point about what our intention were:

```smarty
{{* obtaining array property value *}}
{{[size: 10].size}}
{{* calling array's method *}}
{{[size: 10]->length}}
```

Arguments list is not required when using call operator, that makes following expressions equivalent:

```smarty
{{* obtaining array property value *}}
{{'string'->length}}
{{* calling array's method *}}
{{'string'->length()}}
```

In order to supply arguments to the calling method, enclose comma-separated list of arguments in parentheses:

```smarty
{{* call method with two arguments *}} 
{{'string'->slice(1, -1)}}
```

You can use method calls, and property accessors in various combinations:

```smarty
{{'string'->slice(1, -1)->split[0]->isString}}
```

As it has already been mentioned above, there absolutely no way to obtain a reference to a method in Histone, however macros (like any other object) can be referenced and this references can be used to call a macro. So it's very important to understand the difference between accessing a property, calling object's method and calling macros, the following example shows it:

```smarty
{{* declare a macro *}}
{{macro sayHello(name)}}
    Hello {{name}}!
{{/macro}}

{{* obtain a reference to the macro and put it into the array *}}
{{var myArray = [
    sayHello: sayHello
]}}

{{* obtain reference to a macro and call it *}}
{{myArray.sayHello('world')}}

{{* obtain reference to a macro and call Macro object's method *}}
{{myArray.sayHello->isMacro}}

{{* obtain reference *}}
{{myArray.sayHello->call('world')}}
```

It can be a little bit confusing at the beginning but when you get used to it and remember that when you access object's property (such as array item or string character), you use property accessor operator ("." and "[]"), when you need to call method of an object (such as Array->join or String->split) you use method call operator, and finally when it comes to the point when you need to call a macro, well you just call it.
