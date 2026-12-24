import Utils from './Utils';
import RTTI from './RTTI';
import Parser from './Parser';
import Processor from './Processor';
import Constants from './Constants';
import Result from './classes/Result';
import { parseOptions, rejectCallbackHandler } from './options';

const HistoneArray = RTTI.$Array;

const CACHE_TEXT = 0, CACHE_JSON = 1, CACHE_TEMPLATE = 2;

let RESOURCE_LOADER: any = null,
	CACHE_ENABLED = true,
	// key -> promise of the resource, simultaneous requests share the same promise
	RESOURCE_CACHE = new Map<string, Promise<any>>(),
	// key -> result of the template that doesn't depend on the environment
	TEMPLATE_CACHE = new Map<string, Result>();

const setCache = (enabled) => {
	CACHE_ENABLED = Boolean(enabled);
};

// requests in progress keep the old maps, so they can't bring stale data back
const clearCache = () => {
	RESOURCE_CACHE = new Map();
	TEMPLATE_CACHE = new Map();
};

const getCached = (key: string, useCache: boolean, load: () => Promise<any>) => {

	const cache = RESOURCE_CACHE;

	if (!useCache) {
		cache.delete(key);
		return load();
	}

	let promise = cache.get(key);
	if (!promise) {
		cache.set(key, promise = load());
		// failed request can be repeated
		promise.catch(() => {
			if (cache.get(key) === promise) cache.delete(key);
		});
	}
	return promise;
};

const getNoCacheState = (requestProps) => {
	return (
		requestProps instanceof HistoneArray &&
		requestProps.has('cache') &&
		!RTTI.$toBoolean(requestProps.get('cache'))
	);
};

// requests that differ only in method or data must not share the cached response
const getRequestKey = (requestProps) => {
	if (!(requestProps instanceof HistoneArray)) return [];
	if (!requestProps.has('method') && !requestProps.has('data')) return [];
	return [
		RTTI.$toString(requestProps.get('method')).toUpperCase(),
		RTTI.$toJSON(requestProps.get('data'))
	];
};

const decodeQueryComponent = (value: string) => {
	value = value.replace(/\+/g, ' ');
	try { return decodeURIComponent(value); }
	catch (exception) { return value; }
};

const mergeQueryString = (resourceURI, queryParams) => {

	resourceURI = Utils.parseURI(resourceURI);

	var queryString = resourceURI.query, outputQuery = new HistoneArray();

	if (typeof queryString === 'string') {
		for (const [, key, , value] of queryString.matchAll(/([^?=&]+)(=([^&]*))?/g))
			outputQuery.set(decodeQueryComponent(value || ''), decodeQueryComponent(key));
	}

	if (!(queryParams instanceof HistoneArray)) {
		queryParams = [new HistoneArray(), RTTI.$toString(queryParams)];
		if (queryParams[1]) queryParams[0].set('', queryParams[1]);
		queryParams = queryParams[0];
	}

	resourceURI.query = outputQuery.concat(queryParams).map((value, key) => (
		encodeURIComponent(key) + '=' + encodeURIComponent(RTTI.$toString(value))
	)).getValues().join('&');

	return Utils.formatURI(resourceURI);
};

const filterRequestProps = (resourceURI, requestProps, noCache) => {

	const result: { method: string, cache: boolean, data?: any } = {
		'method': 'GET',
		'cache': !noCache
	};

	if (requestProps instanceof HistoneArray) {

		if (requestProps.has('method')) {
			var method = RTTI.$toString(requestProps.get('method')).toUpperCase();
			result.method = ['GET', 'POST'].indexOf(method) === -1 ? 'GET' : method;
		}

		if (requestProps.has('data')) {
			if (result.method === 'POST')
				result.data = RTTI.$toJavaScript(requestProps.get('data'));
			else resourceURI = mergeQueryString(resourceURI, requestProps.get('data'));
		}


	}

	return { resourceURI, props: result };

};

const setResourceLoader = (resourceLoader) => {
	if (!Utils.isFunction(resourceLoader)) return;
	rejectCallbackHandler(resourceLoader, 2);
	RESOURCE_LOADER = resourceLoader;
};

const loadResource = async (requestURI, noCache?: boolean, requestProps?: any) => {
	if (!RESOURCE_LOADER) return;
	const { resourceURI, props } = filterRequestProps(requestURI, requestProps, noCache);
	return RESOURCE_LOADER(resourceURI, props);
};

const resolveRequest = (requestURI: any, options: any[]) => {
	const { type, scope, values } = parseOptions(options);
	if (Utils.isString(requestURI) && scope) requestURI = Utils.resolveURI(requestURI, scope.baseURI);
	return { requestURI, type, scope, param: RTTI.$toHistone(values[0]) };
};

const loadData = async (cacheType: number, uri: any, options: any[], parse: (data: any) => any) => {

	const { requestURI, type, param: requestProps } = resolveRequest(uri, options);
	if (!Utils.isString(requestURI)) return new Result(undefined);

	const noCache = getNoCacheState(requestProps);
	const key = JSON.stringify([cacheType, requestURI, ...getRequestKey(requestProps)]);

	const result = await getCached(key, CACHE_ENABLED && !noCache, async () => (
		parse(await loadResource(requestURI, noCache, requestProps))
	));

	return new Result(RTTI.$convert(result, type), noCache ? Constants.RTTI_V_DIRTY : Constants.RTTI_V_CLEAN);
};

const parseJSON = (data: any) => {
	if (Utils.isString(data)) try {
		// JSONP
		data = data.replace(/^\s*([$A-Z_][0-9A-Z_$]*)?\s*\(\s*/i, '');
		data = data.replace(/\s*\)\s*(;\s*)*\s*$/, '');
		data = JSON.parse(data);
	} catch (exception) { data = undefined; }
	return RTTI.$toHistone(data);
};

const loadText = (uri: any, ...options: any[]) => (
	loadData(CACHE_TEXT, uri, options, data => Utils.isString(data) ? data : undefined)
);

const loadJSON = (uri: any, ...options: any[]) => (
	loadData(CACHE_JSON, uri, options, parseJSON)
);

const loadTemplate = async (uri: any, ...options: any[]) => {

	const { requestURI, type, scope, param: thisObj } = resolveRequest(uri, options);
	if (!Utils.isString(requestURI)) return new Result(undefined);

	const key = JSON.stringify([CACHE_TEMPLATE, requestURI]),
		useCache = CACHE_ENABLED,
		templates = TEMPLATE_CACHE;

	if (!useCache) templates.delete(key);

	let result = templates.get(key);

	if (!result) {

		const template = await getCached(key, useCache, async () => {
			const template = await loadResource(requestURI);
			if (Utils.isString(template) || Utils.isArray(template)) return Parser(template, requestURI);
		});

		result = await new Processor(requestURI, thisObj, scope ? scope.shadowObj : undefined)
			.enter(scope).process(template);

		if (useCache && !(result.state & Constants.RTTI_V_DIRTY)) {
			// the same template could be processed at the same time, everyone must get the same result
			if (templates.has(key)) result = templates.get(key)!;
			else templates.set(key, result);
		}
	}

	return new Result(RTTI.$convert(result.value, type), result.state);
};

export default {
	$setCache: setCache,
	$clearCache: clearCache,
	$loadText: loadText,
	$loadJSON: loadJSON,
	$require: loadTemplate,
	$setResourceLoader: setResourceLoader
};
