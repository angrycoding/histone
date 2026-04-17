import FS from 'fs-extra';
import URL from 'url';
import Path from 'path';
import Constants from '../src/Constants.js';
import { minify } from 'terser';
import commonjs from '@rollup/plugin-commonjs';
import resolvex from '@rollup/plugin-node-resolve';
import { rollup } from 'rollup';
import minimist from 'minimist';
import PackageJSON from '../package.json' with { type: "json" };
import Histone from '../src/Histone';
import typescript from '@rollup/plugin-typescript';

const __filename = URL.fileURLToPath(import.meta.url);
const __dirname = Path.dirname(__filename);


const HistoneVersion = PackageJSON.version;
const commandLine = minimist(process.argv.slice(2));
const resolve = Path.resolve.bind(Path, __dirname);

const buildTpl = FS.readFileSync(Path.resolve(__dirname, 'build.tpl'), 'utf8');

var
	TMP_DIR = resolve('../tmp'),
	SRC_DIR = resolve('../src'),
	cleanup = () => FS.removeSync(TMP_DIR),

	getBooleanArgument = (name: string) => {
		if (!commandLine.hasOwnProperty(name)) return false;
		if ((name = commandLine[name]) instanceof Array) name = name.pop();
		return (['yes', 'true'].indexOf(String(name).toLowerCase()) !== -1);
	},

	getStringArgument = (name: string) => {
		if (!commandLine.hasOwnProperty(name)) return '';
		if ((name = commandLine[name]) instanceof Array) name = name.pop();
		if (typeof name === 'boolean') return '';
		return String(name);
	},

	// all possible command line arguments
	cmdDefaultLang = getStringArgument('defaultLang'),
	cmdLanguages = [].concat(commandLine.lang || []),
	cmdTarget = Path.resolve(process.cwd(), getStringArgument('target') || resolve('../Histone.js'));


function getLanguages(ret) {

	var result = {};

	forEachParallel(cmdLanguages, function (locale, ret) {
		FS.stat(locale = Path.resolve(process.cwd(), String(locale)), function (error, stats) {
			if (error || !stats.isFile()) return ret();
			var localeId = Path.basename(locale, Path.extname(locale));
			try {

				import(locale).then(({ default: locale }) => {
					if (locale instanceof Function) {
						result[localeId] = locale(Constants);
					}
					ret();
				});

			}
			catch (e) {
				ret();
			}
		});
	}, function () {
		ret(result, result.hasOwnProperty(cmdDefaultLang) ? cmdDefaultLang : Object.keys(result)[0] || null);
	});
}

Histone.setResourceLoader(function (requestURI, ret) {
	FS.readFile(requestURI, 'UTF-8', function (error, template) {
		ret(template);
	});
});

function forEachParallel(collection, iterator, ret) {

	var length = collection.length,
		index = length,
		callback = function () {
			if (!--length) ret();
		};

	if (length) while (index--)
		iterator(collection[index], callback, index);
	else ret();
}

function copySourceTree(path, ret) {
	FS.readdir(path, function (error, files) {
		forEachParallel(files, function (file, ret) {
			FS.lstat(file = Path.resolve(path, file), function (error, stats) {

				if (stats.isDirectory()) copySourceTree(file, ret);

				else if (!['.ts', '.js'].includes(file.slice(-3))) ret();

				else FS.copy(file, file = Path.resolve(TMP_DIR, Path.relative(SRC_DIR, file)), function () {
					ret();
				});

			});
		}, ret);
	});
}

process.on('exit', cleanup);
process.on('SIGINT', cleanup);
process.on('uncaughtException', cleanup);

getLanguages(function (languages, language) {

	copySourceTree(SRC_DIR, async () => {

		try {

			const bundle = await rollup({
				input: Path.resolve(TMP_DIR, 'Histone'),
				plugins: [
					resolvex({
						extensions: ['.js', '.ts']
					}),
					commonjs(),
					typescript()
				]
			});

			const { output } = await bundle.generate({
				format: 'es',
				sourcemap: false,
				banner: `
					const BUILD_VERSION = ${JSON.stringify(HistoneVersion)};
					const BUILD_LANGUAGE = ${JSON.stringify(language)};
					const BUILD_LANGUAGES = ${JSON.stringify(languages)};
				`
			});

			let result = output[0].code;


			result = (await minify(result, {
				ecma: 2020,
				compress: true,
				mangle: true,
				compress: {
					toplevel: true,
					reduce_vars: true,
					inline: true,
					unused: true,
					dead_code: true,
					passes: 2
				}
			})).code;


			Histone(buildTpl).render(result => {
				FS.writeFile(cmdTarget, result, function () {
					process.exit(0);
				});
			}, {
				contents: result,
				version: HistoneVersion,
				languages: languages,
				language: language
			}, Histone.R_STRING);
		} catch (e) {
			console.info(e);
			throw e;
		}

	});

});