import Utils from "../Utils";


class HistoneArray {

	private _map = new Map();
	private _nextIntKey = 0;

	map(iterator: (value: any, key: string) => any): HistoneArray {
		const result = new HistoneArray();
		for (const [key, value] of this._map) result.set(iterator(value, key)); // always a list
		return result;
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