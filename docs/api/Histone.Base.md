# Histone.Base

Used as parent for all Histone data types, provides fake prototype to be used same way as other prototype objects ([Histone.String](Histone.String.md), [Histone.Array](Histone.Array.md) and so on). In fact it's just function(){}. Used to add / modify virtual methods for all Histone values. Any method that is registered on Histone.Base.prototype is going to be available on any Histone value, unless it's overwritten by the child data type.

```javascript
new Histone.Base();
```

### Parameters

Constructor takes no parameters.

### Return value

Instance of Histone.Base

### Basic example

```javascript
Histone.register(Histone.Base.prototype, 'hello', 'world');
// world
console.info(Histone.invoke(undefined, 'hello'));
// world
console.info(Histone.invoke(null, 'hello'));
// world
console.info(Histone.invoke([1, 2, 3], 'hello'));
// world
console.info(Histone.invoke(Histone.global, 'hello'));
// world
console.info(Histone('{{123->hello}}').render());
// world
console.info(Histone('{{"string"->hello}}').render());
// world
console.info(Histone('{{true->hello}}').render());
// world
console.info(Histone('{{getDate->hello}}').render());
```

### Overwrite method registered on Histone.Base.prototype in the child prototype

```javascript
// define method hello for every Histone data type
Histone.register(Histone.Base.prototype, 'hello', 'foo');
// overwrite hello for Strings
Histone.register(Histone.String.prototype, 'hello', 'bar');
// foo
console.info(Histone.invoke(null, 'hello'));
// foo
console.info(Histone('{{true->hello}}').render());
// bar
console.info(Histone.invoke('string', 'hello'));
// bar
console.info(Histone('{{"string"->hello}}').render());
```

### Extending Histone.Base.prototype explicitly

```javascript
// extend Histone.Base
function MyType(){}
MyType.prototype = Object.create(Histone.Base.prototype);
MyType.prototype.constructor = MyType;
// register methods
Histone.register(MyType.prototype, 'toString', '(MyType as string)');
Histone.register(Histone.Global.prototype, 'getMyType', new MyType);
// (MyType as string)
console.info(Histone('{{getMyType}}').render());
```

### Extending Histone.Base.prototype implicitly

```javascript
// extend Histone.Base
function MyType(){}
MyType.prototype = Object.create(Histone.Base.prototype);
MyType.prototype.constructor = MyType;
// register methods
Histone.register(MyType.prototype, 'toString', '(MyType as string)');
Histone.register(Histone.Global.prototype, 'getMyType', new MyType);
// (MyType as string)
console.info(Histone('{{getMyType}}').render());
// call virtual method registered on Histone.Base.prototype, result = false
console.info(Histone('{{getMyType->isString}}').render());
```

### Extending Histone.Base.prototype explicitly

```javascript
// extend Histone.Base
function MyType(){}
// register methods
Histone.register(MyType.prototype, 'toString', '(MyType as string)');
Histone.register(Histone.Global.prototype, 'getMyType', new MyType);
// (MyType as string)
console.info(Histone('{{getMyType}}').render());
// call virtual method registered on Histone.Base.prototype, result = false
console.info(Histone('{{getMyType->isString}}').render());
```
