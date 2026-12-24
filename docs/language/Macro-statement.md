# Macro statement

Macro declaration statement is used to create code - block that might be reused or executed several times. You can compare macro with functions in such languages as JavaScript or PHP, functions and macros serve the same purpose. Macro supports any number of arguments and can be imported from the external template files. In Histone, macros are first-class objects, i. e. they are objects and can be manipulated and passed around just like any other object, specifically, they are [Macro](Macro.md) objects. Macro declaration statement has following format:

```smarty
{{macro macroName(arg1, arg2, argN)}}
    statements
{{/macro}}
```

Formal parameter list enclosed in parentheses is not required, following statements are equivalent:

```smarty
{{* declare macro with empty parameter list *}}
{{macro macroName()}}
    statements
{{/macro}}
 
{{* declare macro with empty parameter list *}}
{{macro macroName}}
    statements
{{/macro}}
```

Macro can use argument values for generating the result:

```smarty
{{macro hello(name)}}
    Hello, {{name}}!    
{{/macro}}
 
{{* call macro *}}
{{hello('Dude')}}
```

Arguments are available by their names (as they named in macro declaration statement), or through arguments property (contains list of all arguments that is passed to the macro when it's called) of the self object that is available in the context of macro's body:

```smarty
{{* reading argument value by name *}}
{{macro hello(g1, g2, g3)}}
    Hello {{g1}}, {{g2}}, {{g3}}!
{{/macro}}
 
{{hello('Dude1', 'Dude2', 'Dude3')}}
 
{{* reading arguments from self.arguments property *}}
{{macro hello()}}
    {{var guests = self.arguments}}
    Hello
    {{for guest in guests}}
        {{guest}}
    {{/for}}!
{{/macro}}
 
{{hello('Dude1', 'Dude2', 'Dude3')}}
```

### self object

Built-in self array can be used to obtain useful information about current macro scope, following properties are available:

- callee - reference to the currently executing macro
- caller - baseURI of the caller's scope
- arguments - array of arguments passed to the macro call, note that default argument values are not applied to the arguments present in this array, values represented exactly as they were supplied to the call expresssion

Following code uses callee property to implement recursive loop:

```smarty
{{macro blaBla(value)}}
    <div>{{value}}</div>
    {{if value}}
        {{self.callee(value - 1)}}
    {{/if}}
{{/macro}}

{{blaBla(10)}}
```

Following code uses caller property to obtain caller's baseURI:

```smarty
{{macro blaBla(value)}}
    {{* both expressions produce equivalent result in this case *}}
    {{self.caller}} = {{getBaseURI}}
{{/macro}}

{{blaBla(10)}}
```

Following code shows the difference between accessing arguments by their names and through arguments array:

```smarty
{{macro blaBla(value = 'DEFAULT')}}
    <div>{{value}} = DEFAULT</div>
    {{* default are not applied on the values in arguments array *}}
    <div>{{self.arguments[0]->isUndefined}} = true</div>
{{/macro}}

{{blaBla()}}
```

### Default parameters

Default macro parameters allow formal parameters to be initialized with default values if no value or undefined is passed:

```smarty
{{macro macroName(value = 10)}}
    {{value}}
{{/macro}}

<div>{{macroName()}} = 10</div>
<div>{{macroName(UNDEFINED)}} = 10</div>
<div>{{macroName("FOO")}} = FOO</div>
```

Already encountered default parameters are not available to later default parameters (unlike in JavaScript):

```smarty
{{macro macroName(value = 10, x = value)}}
    {{x->isUndefined}}
{{/macro}}

<div>{{macroName()}} = true</div>
```

### Return values

By default macro returns generated string, in case if you need to return the value of any other data type, you can use [return](Return-statement.md) statement. The following code uses macro to multiply two numbers and return multiplication result as a number:

```smarty
{{macro multiply(a, b)}}
    {{return a * b}}
{{/macro}}

<div>{{multiply(2, 2)}} = 4</div>
<div>{{multiply(2, 2)->isNumber}} = true</div>
```

[Return](Return-statement.md) statement in combination with macro can be used to implement closures:

```smarty
{{macro makeAdder(x)}}
    
    {{* define closure *}}
    {{macro closure(y)}}
        {{return x + y}}
    {{/macro}}

    {{* return closure *}}
    {{return closure}}

{{/macro}}

{{var add5 = makeAdder(5)}}
{{var add10 = makeAdder(10)}}

<div>{{add5(2)}} = 7</div>
<div>{{add10(2)}} = 12</div>
```

You can do really complex things with closures, following code shows how to simulate classes in Histone:

```smarty
{{macro Api(url)}}

    {{macro getUserList}}
        {{return (url + 'users')}}
    {{/macro}}

    {{macro getUserInfo(userId)}}
        {{return (url + 'users/' + userId)}}
    {{/macro}}

    {{return [
        getUserList: getUserList,
        getUserInfo: getUserInfo
    ]}}

{{/macro}}


{{var api = Api('http://www.my-api.com/')}}

{{api.getUserInfo('user-id')}}
```

A macro created with a macro statement is a Macro object and has all the properties, methods and behavior of Macro objects, see [Macro](Macro.md) for detailed information on macros.

### Short form

A macro that only returns an expression can be written using "=>":

```smarty
{{var sum = (a, b = 2) => a + b}}
<div>{{sum(1)}} = 3</div>
<div>{{[1, 2, 3]->map(x => x * 10)->toJSON}} = [10,20,30]</div>
```
