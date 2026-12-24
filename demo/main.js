import demos from './demos.js';
import { applyChange } from './data.js';
import { highlightHistone, highlightJSON } from './highlight.js';

const TIME_LIMIT = 15000;

const $ = (selector) => document.querySelector(selector);
const nav = $('nav'), frame = $('iframe'), text = $('#text'), error = $('#error'), status = $('#status');

/** Textarea with highlighted text under it. */
const createEditor = (area, highlight, onInput) => {
	const layer = area.previousElementSibling;
	// line break at the end has no height without the text after it
	const paint = () => { layer.innerHTML = highlight(area.value) + '\n'; };
	area.addEventListener('input', () => (paint(), onInput()));
	return {
		get value() { return area.value; },
		set value(value) { area.value = value; paint(); },
		scrollToStart: () => area.parentElement.scrollTo(0, 0)
	};
};

let demo, original, mode, worker, timer, slow, limit, runId = 0, busy = false, output = '', isNew = true, frameReady = false;

const show = () => {
	frame.hidden = mode !== 'html';
	text.hidden = mode !== 'text';
	for (const button of document.querySelectorAll('[data-mode]'))
		button.setAttribute('aria-pressed', button.dataset.mode === mode);
	// variables at the top of a template leave empty lines, they only hide the result
	text.textContent = output.replace(/^\s*\n/, '').trimEnd();
	// isolated frame has no origin to specify
	if (frameReady) frame.contentWindow.postMessage({ html: output, reset: isNew }, '*');
	isNew = false;
};

const showError = (message) => {
	error.hidden = !message;
	error.textContent = message || '';
};

const stopWorker = () => {
	worker?.terminate();
	worker = null;
	busy = false;
};

const finish = ({ data: { id, output: result, error: message, time } }) => {
	if (id !== runId) return;
	busy = false;
	clearTimeout(slow);
	clearTimeout(limit);
	showError(message);
	status.textContent = message ? '' : `${Math.max(1, Math.round(time))} ms`;
	if (message) return;
	output = result;
	show();
};

const render = () => {

	clearTimeout(timer);
	clearTimeout(slow);
	clearTimeout(limit);
	runId++;

	const source = data.value.trim();
	let value;

	try { value = source ? JSON.parse(source) : undefined; }
	catch (exception) {
		status.textContent = '';
		return showError(`Data is not a valid JSON: ${exception.message}`);
	}

	// previous template is still working, its result is not needed anymore
	if (busy) stopWorker();

	if (!worker) {
		worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
		worker.onmessage = finish;
		worker.onerror = () => finish({ data: { id: runId, error: 'The engine is not loaded' } });
	}

	busy = true;
	worker.postMessage({ id: runId, template: template.value, data: value });

	slow = setTimeout(() => { status.textContent = 'Rendering…'; }, 500);

	limit = setTimeout(() => {
		stopWorker();
		status.textContent = '';
		showError(`Template is stopped after ${TIME_LIMIT / 1000} seconds`);
	}, TIME_LIMIT);
};

const onInput = () => {
	$('#reset').hidden = template.value === original.template && data.value === original.data;
	clearTimeout(timer);
	timer = setTimeout(render, 300);
};

const template = createEditor($('#template'), highlightHistone, onInput);
const data = createEditor($('#data'), highlightJSON, onInput);

const reset = () => {
	template.value = original.template;
	data.value = original.data;
	$('#reset').hidden = true;
	render();
};

const load = async (file) => {
	const response = await fetch(file);
	if (!response.ok) throw new Error(`${file} is not loaded: ${response.status}`);
	return response.text();
};

const open = async () => {

	const next = demos.find(({ id }) => id === location.hash.slice(1)) || demos[0];
	demo = next;

	for (const link of nav.children) {
		link.removeAttribute('aria-current');
		if (link.hash !== '#' + next.id) continue;
		link.setAttribute('aria-current', 'page');
		link.scrollIntoView({ block: 'nearest', inline: 'nearest' });
	}

	try {
		const [template, data] = await Promise.all(['tpl', 'json'].map(type => load(`demos/${next.id}.${type}`)));
		// another demo has been opened while this one was loading
		if (demo !== next) return;
		original = { template: template.trimEnd(), data: data.trimEnd() };
	} catch (exception) {
		return showError(exception.message);
	}

	$('#hint').textContent = next.data;
	mode = next.text ? 'text' : 'html';
	output = '';
	isNew = true;
	show();
	isNew = true;
	reset();
	template.scrollToStart();
	data.scrollToStart();
};

nav.append(...demos.map(({ id, title }) => Object.assign(document.createElement('a'), { href: '#' + id, textContent: title })));

$('#reset').addEventListener('click', reset);

for (const button of document.querySelectorAll('[data-mode]'))
	button.addEventListener('click', () => { mode = button.dataset.mode; show(); });

// Tab adds an indent, but after Escape it moves the focus as usual
let tabMovesFocus = false;
$('main').addEventListener('keydown', (event) => {
	if (event.target.tagName !== 'TEXTAREA') return;
	if (event.key === 'Tab' && !event.shiftKey && !tabMovesFocus) {
		event.preventDefault();
		document.execCommand('insertText', false, '\t');
	}
	else if (event.key !== 'Shift') tabMovesFocus = event.key === 'Escape';
});

addEventListener('message', ({ source, data: message }) => {
	if (source !== frame.contentWindow) return;
	if (message.ready) {
		frameReady = true;
		return show();
	}
	try {
		const value = applyChange(JSON.parse(data.value || 'null'), JSON.parse(message.change));
		data.value = JSON.stringify(value, null, 2);
	} catch (exception) {
		return showError(`Wrong data-set attribute: ${exception.message}`);
	}
	onInput();
	render();
});

// the frame says when it's ready, so it's loaded after the listener is added
frame.src = 'frame.html';

addEventListener('hashchange', open);
open();
