// checks the examples written as {{expression}} = result

import FS from 'node:fs';

const read = (page) => FS.readFileSync(new URL(`../../docs/language/${page}.md`, import.meta.url), 'utf8');

export default ['Date', 'Number-toFixed'].flatMap(page => (
	[...read(page).matchAll(/```smarty\n([^]*?)```/g)].map(([, example]) => {
		const test = async (Histone) => {
			const text = await Histone(example).render(Histone.R_STRING);
			const lines = text.replace(/<[^>]*>/g, '').split('\n').filter(line => line.includes(' = '));
			const expected = example.split('\n').filter(line => line.includes('}} = ')).length;
			return lines.length === expected && lines.every(line => {
				const [actual, result] = line.trim().split(' = ');
				return actual === result;
			});
		};
		test.toString = () => example;
		return test;
	})
));
