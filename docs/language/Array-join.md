# Array→join

Joins all elements of an array into a string. Takes one optional argument "separator", that specifies a string to separate each element of the array. The separator is converted to a string if necessary. If omitted, separator is considered to be an empty string and all elements are joined without any characters in between them. The following example creates an array with three elements, then joins provided array five times: using default separator (empty string), empty string, " and ", " + ", then zero and an array (both will be converted to a string implicitly):

```smarty
{{var a = ['Wind', 'Rain', 'Fire']}}
<div>{{a->join}} = WindRainFire</div>
<div>{{a->join('')}} = WindRainFire</div>
<div>{{a->join(' and ')}} = Wind and Rain and Fire</div>
<div>{{a->join(' + ')}} = Wind + Rain + Fire</div>
<div>{{a->join(0)}} = Wind0Rain0Fire</div>
<div>{{a->join(['*'])}} = Wind*Rain*Fire</div>
```
