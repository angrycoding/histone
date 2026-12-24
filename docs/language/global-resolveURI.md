# global→resolveURI

The resolveURI function takes a relative URI and a base URI as arguments, and constructs an absolute URI according to RFC3986. If relative URI is not provided function immediately returns Undefined, otherwise relative URI is converted to string. If base URI is not provided, the base URI of the current template is used, otherwise base URI is converted to string.

```php
global->resolveURI(relativeURI[, baseURI])
```

```smarty
{{* both arguments are specified *}}
<div>{{resolveURI('foo', 'http://abc.com/')}} = http://abc.com/foo</div>
{{* first argument will be implicitly converted to string *}}
<div>{{resolveURI(123, 'http://abc.com/')}} = http://abc.com/123</div>
{{* following expressions will give equivalent results *}}
<div>{{resolveURI('foo')}} = {{resolveURI('foo', getBaseURI)}}</div>
```
