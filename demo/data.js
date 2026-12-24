/**
 * Applies the value of the data-set attribute. An object changes only the listed fields,
 * the key can be a path like "cells.3". Anything else replaces the whole data.
 */
export const applyChange = (data, change) => {
	const isObject = (value) => value !== null && typeof value === 'object';
	if (!isObject(change) || Array.isArray(change) || !isObject(data)) return change;
	const result = structuredClone(data);
	for (const [path, value] of Object.entries(change)) {
		const keys = path.split('.'), last = keys.pop();
		let target = result;
		for (const key of keys) {
			if (!Object.hasOwn(target, key) || !isObject(target[key])) return data;
			target = target[key];
		}
		if (last !== '__proto__') target[last] = value;
	}
	return result;
};
