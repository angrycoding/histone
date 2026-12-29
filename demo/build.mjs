// Puts the demo page together with Histone.js into demo/dist, --serve also opens it on localhost.
import FS from 'node:fs';
import HTTP from 'node:http';
import Path from 'node:path';

const ROOT = Path.resolve(import.meta.dirname), DIST = Path.join(ROOT, 'dist');
const FILES = ['index.html', 'frame.html', 'style.css', 'main.js', 'worker.js', 'data.js', 'demos.js', 'highlight.js', 'demos', 'llms.txt'];
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json' };

FS.rmSync(DIST, { recursive: true, force: true });
for (const file of FILES) FS.cpSync(Path.join(ROOT, file), Path.join(DIST, file), { recursive: true });
FS.copyFileSync(Path.join(ROOT, '../Histone.js'), Path.join(DIST, 'Histone.js'));

if (process.argv.includes('--serve')) {
	const port = Number(process.env.PORT) || 8080;
	HTTP.createServer((request, response) => {
		const { pathname } = new URL(request.url, 'http://localhost');
		// files are served from the sources, so changes are visible after reload
		const name = Path.normalize(decodeURIComponent(pathname === '/' ? '/index.html' : pathname)).slice(1);
		const isKnown = name === 'Histone.js' || FILES.includes(name.split(Path.sep)[0]);
		const file = Path.join(name === 'Histone.js' ? DIST : ROOT, name);
		if (!isKnown || !FS.existsSync(file) || !FS.statSync(file).isFile()) return response.writeHead(404).end('Not found');
		response.writeHead(200, { 'Content-Type': `${TYPES[Path.extname(file)] || 'text/plain'}; charset=utf-8`, 'Cache-Control': 'no-store' });
		FS.createReadStream(file).pipe(response);
	}).listen(port, '127.0.0.1', () => console.info(`http://localhost:${port}`));
}
