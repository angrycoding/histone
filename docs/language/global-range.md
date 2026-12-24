# global→range

Create an array containing a range of elements:

```smarty
{{* using count *}}
<div>{{range(10)->toJSON}} = [0,1,2,3,4,5,6,7,8,9]</div>
<div>{{range(-5)->toJSON}} = [-4,-3,-2,-1,0]</div>
{{* using both start and end *}}
<div>{{range(4, 10)->toJSON}} = [4,5,6,7,8,9,10]</div>
<div>{{range(10, 4)->toJSON}} = [10,9,8,7,6,5,4]</div>
{{* using step argument *}}
<div>{{range(0, 30, 5)->toJSON}} = [0,5,10,15,20,25,30]</div>
```
