import Utils from "../Utils";


class HistoneArray {

	private _map = new Map();
	private _nextIntKey = 0;

	map(retn: any, retf?: any): any {

		var key, processItem,
			keys = this.getKeys(),
			values = this.getValues(),
			result = new HistoneArray();

		if (!Utils.isFunction(retf)) {
			while (keys.length)
				result.set(retn(values.shift(), keys.shift()));
			return result;
		}

		else Utils.forAsync((next, index) => {
			if (next) {
				key = keys[index];
				if (!processItem) processItem = (value) => (result.set(value, key), next());
				retn(values[index], processItem, key, this);
			} else retf(result);
		}, 0, values.length - 1);
	}

	filter(retn, retf) {

		var key, value, processItem,
			keys = this.getKeys(),
			values = this.getValues(),
			isArray = this.isArray(),
			result = new HistoneArray();

		Utils.forAsync((next, index) => {
			if (!next) return retf(result);
			key = keys[index], value = values[index];
			if (!processItem) processItem = (include) => {
				if (include) result.set(value, isArray ? undefined : key);
				next();
			};
			retn(value, processItem, key, this);
		}, 0, values.length - 1);

	}

	some(retn, retf) {

		var processItem,
			keys = this.getKeys(),
			values = this.getValues();

		Utils.forAsync((next, index) => {
			if (next) {
				if (!processItem) processItem = (result) => (result ? retf(true) : next());
				retn(values[index], processItem, keys[index], this);
			} else retf(false);
		}, 0, values.length - 1);
	}

	every(retn, retf) {

		var processItem,
			keys = this.getKeys(),
			values = this.getValues();

		Utils.forAsync((next, index) => {
			if (next) {
				if (!processItem) processItem = (result) => (result ? next() : retf(false));
				retn(values[index], processItem, keys[index], this);
			} else retf(true);
		}, 0, values.length - 1);
	}

	clone() {

		var value,
			keys = [...this._map.keys()],
			values = [...this._map.values()],
			result = new HistoneArray();

		while (keys.length) {
			value = values.shift();
			if (value instanceof HistoneArray)
				value = value.clone();
			result.set(value, keys.shift());
		}

		return result;
	}

	isMap() {
		for (var keys = this.getKeys(), c = 0; c < keys.length; c++)
			if (keys[c] !== String(c)) return true;
		return false;
	}

	isArray() {
		return !this.isMap();
	}

	getLength() {
		return this._map.size;
	}

	has(key: any) {
		return this._map.has(String(key));
	}

	get(key: any) {
		return this._map.get(String(key));
	}

	set(value: any, key?: any) {

		var intKey = Utils.str2num(key);

		if (Utils.isInteger(intKey) && intKey >= 0) {
			this._nextIntKey = Math.max(this._nextIntKey, (key = intKey) + 1);
		}

		else if (Utils.isUndefined(key)) {
			key = this._nextIntKey++;
		}

		this._map.set(String(key), value);


		return value;
	}

	forEachAsync(ret) {

		var last = this._map.size - 1,
			keys = this.getKeys(),
			values = this.getValues();

		Utils.forAsync((iterator, iteration) => {

			if (iterator) ret(iterator, values[iteration], keys[iteration], iteration, last);
			else ret();

		}, 0, last);

	}

	concat(...others: HistoneArray[]): HistoneArray {

		var arg, isMap = false,
			keys: string[] = [], values: any[] = [],
			result = new HistoneArray(),
			args: any[] = [this, ...others];

		while (args.length) if ((arg = args.shift()) instanceof HistoneArray) {
			if (arg.isMap()) isMap = true;
			keys = keys.concat(arg.getKeys());
			values = values.concat(arg.getValues());
		}

		while (values.length) if (isMap)
			result.set(values.shift(), keys.shift());
		else result.set(values.shift());

		return result;

	}

	toJavaScript(toJavaScript: (value: any) => any = (value) => value): any {

		var i, key, value, index = 0,
			result: any = [], isArray: any = true,
			keys = this.getKeys(),
			values = this.getValues();

		for (i = 0; i < values.length; i++) {

			key = keys[i], value = toJavaScript(values[i]);
			if (isArray) result.push(value); else result[key] = value;

			if (isArray && key !== String(index++)) {
				isArray = {};
				for (index = 0; index < result.length; index++)
					isArray[keys[index]] = result[index];
				result = isArray;
				isArray = false;
			}
		}
		return result;
	}

	getFirst() {
		var values = [...this._map.values()];
		return values[0];
	}

	getLast() {
		var values = [...this._map.values()];
		return values[values.length - 1];
	}

	getValues() {
		return [...this._map.values()];
	}

	getKeys() {
		return [...this._map.keys()];
	};

}

export default HistoneArray;