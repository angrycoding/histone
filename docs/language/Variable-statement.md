# Variable statement

Used to declare a variable. This statement has two forms:

```smarty
{{* short form *}}
{{var varName = expression}}
```

Where varName - variable name, that can be any legal identifier and expression - initial value of the variable. This short form is used in many programming languages (such as JavaScript). Multiple variables can also be defined within the same statement:

```smarty
{{var var1 = 10, var2 = 20, var3 = 30}}
```

Second form is needed when you need to initialize the variable with the result of a complex expression or multiline string literal:

```smarty
{{* initializing variable with the multiline string literal *}}
{{var varName = 'MY SUPER DUPER STRING\nALONG WITH ANNOYING LINE\nBREAK CHARACTERS'}}
```

As you can see, initialization of a string variable as it shown above is not the most convenient way (what if you need to initialize the variable with some HTML - fragment?), in order to solve the problem, {{var}} statement has extended form:

```smarty
{{* initialize the variable with multiline string literal using extendd form of the var statement *}}
{{var myString}}
     MY SUPER DUPER STRING
     WITHOUT ANNOYING LINE
     BREAK CHARACTERS
{{/var}}
 
{{* initialize the variable with HTML - code *}}
{{var myHTML}}
    <div style="border: 1px solid red;">
        hello world
    </div>
{{/var}}
```

Extended form allows you to initialize the variable with the value that is generated using control structures and another statements:

```smarty
{{* initialize variable using for loop *}}
{{var veryCoolVar}}
    {{for x in [1, 2, 3]}}
        {{x}}
    {{/for}}
{{/var}}
```

You can also declare other variables inside the body of the extended {{var}} statement, in this case such variables becomes local for the {{var}} statement body context and their values will not be available outside of it:

```smarty
{{* local variable declaration *}}
{{var veryCoolVar}}
    {{var temp = 10}}
    {{temp}}
{{/var}}
 
{{* temp variable is not declared in this context *}}
{{temp}}
```

Be careful when you declare the variable that has the same name as the variable that has been already declared in the top context, because local variables hides the values of the variables that has been declared in the top context:

```smarty
{{* global variable declaration *}}
{{var globalVar = 'GLOBAL'}}
 
{{var veryCoolVar}}
    {{globalVar}}
    {{var globalVar = 'LOCAL'}}
    {{globalVar}}
{{/var}}
 
{{* veryCoolVar value is 'GLOBAL LOCAL' *}}
{{veryCoolVar}}
 
{{* globalVar value is 'GLOBAL' *}}
{{globalVar}}
```

It's important to know that if variable name is followed by "=" character, then {{var}} tag cannot be paired with a closing {{/var}} tag, in other words you can't mix short and extended form in the same statement:

```smarty
{{* can't use short and extended form in the same time *}}
{{var myString = 'MY STRING'}}
     MY SUPER DUPER STRING
     WITHOUT ANNOYING LINE
     BREAK CHARACTERS
{{/var}}
```
