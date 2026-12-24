# Literal statement

It is sometimes necessary to ignore some parts of the template that is by default would be processed. A classic example is embedding Javascript or CSS code in a template, as well as using {{ and }} characters somewhere else. The problem arises, because this languages uses { and } characters, which is as well used as template tag separators. In order to solve the problem, you can enclose verbatim content into {{% %}} separators:

```smarty
{{* escaping {{ and }} characters *}}
{{% {{2 * 2}} %}}
```
