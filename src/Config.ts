import ru from '../i18n/ru';
import en from '../i18n/en';

// Development defaults. build/build.ts replaces this module
// with the version and the languages requested on the command line.
export default {
	VERSION: 'dev',
	LANGUAGE: 'ru',
	LANGUAGES: { ru, en }
};
