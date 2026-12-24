// Templates are rendered here, so the page can stop a template that never ends.
import Histone from './Histone.js';

Histone.setResourceLoader(async (uri, { method, data }) => {
	const response = await fetch(uri, {
		method, credentials: 'omit',
		body: data === undefined ? undefined : JSON.stringify(data)
	});
	if (!response.ok) throw new Error(`${uri}: ${response.status}`);
	return response.text();
});

onmessage = async ({ data: { id, template, data } }) => {
	const start = performance.now();
	try {
		const output = await Histone(template, 'template').render(data, Histone.R_STRING);
		postMessage({ id, output, time: performance.now() - start });
	} catch (error) {
		postMessage({ id, error: error.message });
	}
};
