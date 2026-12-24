import Utils from './Utils';
import Constants from './Constants';

const languages = Constants.LANGUAGES;

let language = Constants.LANGUAGE;

const i18n = (stringId: number, stringIndex: number = 0, stringForm: number = 0) => {
	if (language) {
		var result = languages[language];
		if (result && result.hasOwnProperty(stringId)) {
			result = result[stringId];
			if (Utils.isString(result)) return result;
			if (Utils.isArray(result) && Utils.isInteger(stringIndex) &&
				stringIndex >= 0 && stringIndex < result.length) {
				result = result[stringIndex];
				if (Utils.isString(result)) return result;
				if (Utils.isArray(result)) {
					if (!Utils.isInteger(stringForm) || stringForm < 0) stringForm = 0;
					if (stringForm >= result.length) stringForm = result.length - 1;
					return result[stringForm];
				}
			}
			return result;
		}
	}
}

i18n.$setLanguage = (lang) => {
	if (Constants.LANGUAGE) {
		if (Utils.isString(lang) &&
			languages.hasOwnProperty(lang)) {
			language = lang;
		}
	}
};

export default i18n;