# Conditional statement

Conditional structure {{if}} simulates the behavior of a similar structure in most programming languages. Every tag {{if}} must have it's pair {{/if}}. It's also possible to use {{elseif}} as well as {{else}}:

```smarty
{{if EXPRESSION}}
    ...
{{elseif EXPRESSION}}
    ...
{{elseif EXPRESSION}}
    ...
{{else}}
    ...
{{/if}}
```

{{elseif}} and {{else}} tags are optional, but it's important to remember that it's possible to use several {{elseif}} tags, while in the mean time there is only one {{else}} tag can present and in case if it's present, it must be located after all {{else if}} tags.
