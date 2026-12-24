import RTTI from '../RTTI';
import Constants from '../Constants';

const
	HistoneArray = RTTI.$Array,
	HistoneMacro = RTTI.$Macro,
	Result = RTTI.$Result,
	BasePrototype = RTTI.$Base.prototype,
	ArrayPrototype = HistoneArray.prototype;

const mergeSort = async (items: any[], isGreater: (left: any, right: any) => boolean | Promise<boolean>): Promise<any[]> => {
	if (items.length < 2) return items;
	const middle = Math.floor(items.length / 2);
	const left = await mergeSort(items.slice(0, middle), isGreater);
	const right = await mergeSort(items.slice(middle), isGreater);
	const result: any[] = [];
	let l = 0, r = 0;
	while (l < left.length && r < right.length)
		result.push(await isGreater(left[l], right[r]) ? right[r++] : left[l++]);
	return result.concat(left.slice(l), right.slice(r));
};

RTTI.$register(BasePrototype, 'isArray', false);
RTTI.$register(BasePrototype, 'toArray', (self) => {
	if (self instanceof HistoneArray) return self;
	var result = new HistoneArray();
	result.set(self);
	return result;
});

RTTI.$register(ArrayPrototype, Constants.RTTI_M_GET, (self, args) => self.get(args[0]));
RTTI.$register(ArrayPrototype, Constants.RTTI_M_TOJS, (self) => self.toJavaScript(RTTI.$toJavaScript));
RTTI.$register(ArrayPrototype, 'isArray', true);
RTTI.$register(ArrayPrototype, 'toBoolean', true);
RTTI.$register(ArrayPrototype, 'length', (self) => self.getLength());
RTTI.$register(ArrayPrototype, 'keys', (self) => self.getKeys());
RTTI.$register(ArrayPrototype, 'values', (self) => self.getValues());
RTTI.$register(ArrayPrototype, 'first', (self) => self.getFirst());
RTTI.$register(ArrayPrototype, 'last', (self) => self.getLast());
RTTI.$register(ArrayPrototype, 'has', (self, args) => self.has(RTTI.$toString(args[0])));

RTTI.$register(ArrayPrototype, 'toString', (self) => {
	var value, result: any[] = [], values = self.getValues();
	while (values.length) {
		if (value = RTTI.$toString(values.shift())) {
			result.push(value);
		}
	}
	return result.join(' ');
});

RTTI.$register(ArrayPrototype, 'toJSON', (self) => {
	var index = 0, result: any[] = [], isArray = true,
		keys = self.getKeys(), values = self.getValues();
	for (var c = 0; c < values.length; c++) {
		result.push(RTTI.$toJSON(values[c]));
		if (isArray && keys[c] !== String(index++)) {
			isArray = false;
		}
	}
	if (isArray) return '[' + result.join(',') + ']';
	return '{' + result.map((value, index) => {
		return JSON.stringify(keys[index]) + ':' + value;
	}).join(',') + '}';
});

RTTI.$register(ArrayPrototype, 'join', (self, args) => {
	var result: any[] = [], values = self.getValues(), separator = '';
	if (args.length > 0) separator = RTTI.$toString(args[0]);
	while (values.length) result.push(RTTI.$toString(values.shift()));
	return result.join(separator);
});

RTTI.$register(ArrayPrototype, 'chunk', (self, args) => {

	var result: any[] = [],
		size = RTTI.$toInt(args[0], 1),
		values = self.getValues(),
		keys = self.isArray() ? [] : self.getKeys();

	if (size === undefined) size = 1;
	for (var chunk, c = 0; c < values.length; c++) {
		if (c % size === 0) result.push(chunk = new HistoneArray);
		chunk.set(values[c], keys[c]);
	}
	return result;
});

RTTI.$register(ArrayPrototype, 'some', async (self, args, scope) => {
	const macro = args.shift();
	if (!(macro instanceof HistoneMacro)) return false;
	const keys = self.getKeys(), values = self.getValues();
	let resultState = Constants.RTTI_V_CLEAN;
	for (let c = 0; c < values.length; c++) {
		const { value, state } = await macro.call([...args, values[c], keys[c], self], scope);
		resultState |= state;
		if (RTTI.$toBoolean(value)) return new Result(true, resultState);
	}
	return new Result(false, resultState);
});

RTTI.$register(ArrayPrototype, 'every', async (self, args, scope) => {
	const macro = args.shift();
	if (!(macro instanceof HistoneMacro)) return false;
	const keys = self.getKeys(), values = self.getValues();
	let resultState = Constants.RTTI_V_CLEAN;
	for (let c = 0; c < values.length; c++) {
		const { value, state } = await macro.call([...args, values[c], keys[c], self], scope);
		resultState |= state;
		if (!RTTI.$toBoolean(value)) return new Result(false, resultState);
	}
	return new Result(true, resultState);
});

RTTI.$register(ArrayPrototype, 'filter', async (self, args, scope) => {
	const macro = args.shift();
	if (!(macro instanceof HistoneMacro)) return [];
	const keys = self.getKeys(), values = self.getValues();
	const result = new HistoneArray(), isArray = self.isArray();
	let resultState = Constants.RTTI_V_CLEAN;
	for (let c = 0; c < values.length; c++) {
		const { value, state } = await macro.call([...args, values[c], keys[c], self], scope);
		resultState |= state;
		if (RTTI.$toBoolean(value)) result.set(values[c], isArray ? undefined : keys[c]);
	}
	return new Result(result, resultState);
});

RTTI.$register(ArrayPrototype, 'map', async (self, args, scope) => {
	const macro = args.shift();
	if (!(macro instanceof HistoneMacro)) return new Array(self.getLength()).fill(undefined);
	const keys = self.getKeys(), values = self.getValues();
	const result = new HistoneArray();
	let resultState = Constants.RTTI_V_CLEAN;
	for (let c = 0; c < values.length; c++) {
		const { value, state } = await macro.call([...args, values[c], keys[c], self], scope);
		resultState |= state;
		result.set(value, keys[c]);
	}
	return new Result(result, resultState);
});

RTTI.$register(ArrayPrototype, 'group', async (self, args, scope) => {
	const macro = args.shift();
	if (!(macro instanceof HistoneMacro)) return self;
	const keys = self.getKeys(), values = self.getValues();
	const result = new HistoneArray();
	let resultState = Constants.RTTI_V_CLEAN;
	for (let c = 0; c < values.length; c++) {
		const { value, state } = await macro.call([...args, values[c], keys[c], self], scope);
		resultState |= state;
		const group = RTTI.$toString(value);
		if (!result.has(group)) result.set(new HistoneArray(), group);
		result.get(group).set(values[c]);
	}
	return new Result(result, resultState);
});

RTTI.$register(ArrayPrototype, 'find', async (self, args, scope) => {
	const macro = args.shift();
	if (!(macro instanceof HistoneMacro)) return undefined;
	const returnKey = RTTI.$toBoolean(args.shift());
	const keys = self.getKeys(), values = self.getValues();
	let resultState = Constants.RTTI_V_CLEAN;
	for (let c = 0; c < values.length; c++) {
		const { value, state } = await macro.call([...args, values[c], keys[c], self], scope);
		resultState |= state;
		if (RTTI.$toBoolean(value)) return new Result((returnKey ? keys : values)[c], resultState);
	}
	return new Result(undefined, resultState);
});

RTTI.$register(ArrayPrototype, 'slice', (self, args) => {
	var offset = RTTI.$toInt(args[0]),
		length = RTTI.$toInt(args[1]),
		result = new HistoneArray(),
		values = self.getValues(),
		arrLen = values.length,
		keys = self.isArray() ? [] : self.getKeys();
	if (offset === undefined) offset = 0;
	if (offset < 0) offset = arrLen + offset;
	if (offset < 0) offset = 0;
	if (offset > arrLen) return [];
	if (length === undefined) length = 0;
	if (length === 0) length = arrLen - offset;
	if (length < 0) length = arrLen - offset + length;
	if (length <= 0) return [];
	values = values.slice(offset, offset + length);
	keys = keys.slice(offset, offset + length);
	while (values.length) result.set(values.shift(), keys.shift());
	return result;
});

RTTI.$register(ArrayPrototype, 'set', (self, args) => {
	if (!args.length) return self;
	self = self.clone();
	self.set(args[0], args[1]);
	return self;
});

RTTI.$register(ArrayPrototype, 'shuffle', (self) => {

	var keys = self.getKeys(),
		values = self.getValues(),
		rIndex, cIndex = keys.length,
		result = new HistoneArray(),
		isArray = self.isArray();

	while (cIndex) {
		rIndex = Math.floor(Math.random() * cIndex--);
		keys[rIndex] = [keys[cIndex], keys[cIndex] = keys[rIndex]][0];
		values[rIndex] = [values[cIndex], values[cIndex] = values[rIndex]][0];
	}

	while (values.length) result.set(values.shift(), isArray ? undefined : keys.shift());

	return result;
}, Constants.RTTI_V_DIRTY);

RTTI.$register(ArrayPrototype, 'flip', (self) => {
	var keys = self.getKeys(), values = self.getValues(), result = new HistoneArray();
	while (keys.length) result.set(keys.shift(), values.shift());
	return result;
});

RTTI.$register(ArrayPrototype, 'reverse', (self, args) => {
	var isArray = self.isArray(), keys = self.getKeys(),
		values = self.getValues(), result = new HistoneArray();
	while (values.length) result.set(values.pop(), isArray ? undefined : keys.pop());
	return result;
});

RTTI.$register(ArrayPrototype, 'sort', async (self, args, scope) => {

	const sorter = args.shift(),
		keys = self.isArray() ? [] : self.getKeys(),
		items = self.getValues().map((value, index) => ({ key: keys[index], value }));

	let resultState = Constants.RTTI_V_CLEAN;

	const sorted = await mergeSort(items, sorter instanceof HistoneMacro ? async (left, right) => {
		const { value, state } = await sorter.call([
			...args, left.value, right.value, left.key, right.key
		], scope);
		resultState |= state;
		return RTTI.$toBoolean(value);
	} : (left, right) => RTTI.$toString(left.value) > RTTI.$toString(right.value));

	const result = new HistoneArray();
	for (const { key, value } of sorted) result.set(value, key);
	return new Result(result, resultState);
});





RTTI.$register(ArrayPrototype, 'reduce', async (self, args, scope) => {
	const macro = args.shift();
	if (!(macro instanceof HistoneMacro)) return undefined;
	const keys = self.getKeys(), values = self.getValues();
	let resultState = Constants.RTTI_V_CLEAN, offset = 0;
	let result = (args.length ? args.shift() : values[offset++]);
	for (let c = offset; c < values.length; c++) {
		const { value, state } = await macro.call([...args, result, values[c], keys[c], self], scope);
		resultState |= state;
		result = value;
	}
	return new Result(result, resultState);
});
