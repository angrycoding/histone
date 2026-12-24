import FS from 'node:fs';
import Path from 'node:path';
import URL from 'node:url';
import minimist from 'minimist';
import { minify } from 'terser';
import { rollup, type Plugin } from 'rollup';
import typescript from '@rollup/plugin-typescript';
import Histone from '../src/Histone';

const ROOT = Path.resolve(Path.dirname(URL.fileURLToPath(import.meta.url)), '..');
const CONFIG_PATH = Path.resolve(ROOT, 'src/Config.ts');
const VERSION: string = JSON.parse(FS.readFileSync(Path.resolve(ROOT, 'package.json'), 'utf8')).version;

const args = minimist(process.argv.slice(2), { string: ['lang', 'defaultLang', 'target'] });
const target = Path.resolve(process.cwd(), args.target || Path.resolve(ROOT, 'Histone.js'));

const languageFiles = new Map<string, string>();

for (const file of [args.lang || []].flat()) {
	const path = Path.resolve(process.cwd(), file);
	if (!FS.existsSync(path)) throw new Error(`language file not found: ${path}`);
	languageFiles.set(Path.basename(path, Path.extname(path)), path);
}

const languages = [...languageFiles.keys()];
const language = args.defaultLang || languages[0] || null;

if (language !== null && !languages.includes(language))
	throw new Error(`default language "${language}" is not in the list of languages: ${languages.join(', ')}`);

// replaces development version of src/Config.ts
const configPlugin: Plugin = {
	name: 'histone-config',
	load(id) {
		if (Path.resolve(id) !== CONFIG_PATH) return null;
		return [
			...languages.map((id, index) => `import lang${index} from ${JSON.stringify(languageFiles.get(id))};`),
			`export default {`,
			`	VERSION: ${JSON.stringify(VERSION)},`,
			`	LANGUAGE: ${JSON.stringify(language)},`,
			`	LANGUAGES: { ${languages.map((id, index) => `${JSON.stringify(id)}: lang${index}`).join(', ')} }`,
			`};`
		].join('\n');
	}
};

const bundle = await rollup({
	input: Path.resolve(ROOT, 'src/Histone.ts'),
	plugins: [
		configPlugin,
		// type errors must fail the build
		typescript({
			tsconfig: Path.resolve(ROOT, 'tsconfig.json'),
			noEmit: false,
			noEmitOnError: true
		})
	]
});

const { output } = await bundle.generate({ format: 'es' });
await bundle.close();

const { code } = await minify(output[0].code, {
	ecma: 2020,
	module: true,
	mangle: true,
	compress: { passes: 2 }
});

const template = FS.readFileSync(Path.resolve(ROOT, 'build/build.tpl'), 'utf8');

const result: string = await Histone(template).render(
	{ contents: code, version: VERSION, languages, language },
	Histone.R_STRING
);

FS.writeFileSync(target, result);
console.info(`${target}: ${VERSION}, ${result.length} bytes, languages: ${languages.join(', ') || 'none'}`);
