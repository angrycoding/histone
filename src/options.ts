import Constants from './Constants';

const CALLBACK_ERROR = 'callbacks are not supported since version 6, use the returned promise';

/** Separates return type and scope from the values, they can go in any order. */
export const parseOptions = (args: any[]) => {
	let type: any, scope: any;
	const values: any[] = [];
	for (const arg of args) {
		if (typeof arg === 'function') throw new TypeError(CALLBACK_ERROR);
		if (!type && arg instanceof Constants.RTTI_R) type = arg;
		else if (!scope && arg instanceof Constants.PROCESSOR) scope = arg;
		else values.push(arg);
	}
	return { type, scope, values };
};

/** Old handlers got the callback as an extra argument, they would never return the result. */
export const rejectCallbackHandler = (handler: any, maxLength: number) => {
	if (typeof handler === 'function' && handler.length > maxLength) throw new TypeError(CALLBACK_ERROR);
};
