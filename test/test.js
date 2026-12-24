import FS from 'node:fs/promises';
import { existsSync } from 'node:fs';
import Path from 'node:path';
import { fileURLToPath } from 'node:url';
import Colors from 'colors';
import Minimist from 'minimist';
import Constants from '../src/Constants';

const ROOT = Path.dirname(fileURLToPath(import.meta.url));
const commandLine = Minimist(process.argv.slice(2), { string: ['histone', 'suite'] });

// tests change the runtime, so every test imports its own copy of Histone, this only works
// for the bundle: when importing from src, modules like RTTI would be shared between the tests
const histonePath = (
	commandLine.histone ?
		Path.resolve(commandLine.histone) :
		Path.resolve(ROOT, '../Histone.js')
);

if (!existsSync(histonePath)) {
	console.error(`${histonePath} not found, run "npm run build" first`);
	process.exit(1);
}

const getHistone = async () => (await import(`${histonePath}?r=${Math.random()}`)).default;

const getSuites = async (path) => {
	if (!(await FS.stat(path)).isDirectory()) return [path];
	const files = (await FS.readdir(path)).sort();
	const suites = await Promise.all(files.map(file => getSuites(Path.resolve(path, file))));
	return suites.flat().filter(file => file.endsWith('.js'));
};

// test is either a template that must return true, or a function that returns true or its promise
const runTest = async (test) => {
	const Histone = await getHistone();
	if (typeof test === 'string') return Histone(test).render();
	return test(Histone, histonePath, Constants);
};

let counter = 0, message = '';

const fail = (error) => {
	console.info(Colors.red(message));
	if (error) console.error(error);
	process.exit(1);
};

// nothing else to do, but the test is still waiting for its promise
process.on('beforeExit', () => fail(new Error('test never finished')));

for (const suite of await getSuites(commandLine.suite ? Path.resolve(commandLine.suite) : Path.resolve(ROOT, 'tests'))) {

	console.info(`\n[ SUITE ] ${Colors.underline(suite)}\n`);

	for (const test of [(await import(suite)).default].flat()) {
		counter++;
		message = String(test);
		try { if (!await runTest(test)) fail(); }
		catch (error) { fail(error); }
		console.info(Colors.green(message));
	}
}

console.info('--------------------------------------------------------');
console.info('counter =', counter);
process.exit(0);
