import HistoneArray from './Array';
import Constants from '../Constants';


class HistoneGlobal extends HistoneArray {
	constructor() {
		super();
		this.set(Constants.VERSION, 'version');
		// @ts-ignore
		try { this.set(this === window && 'browser', 'server'); }
		catch (exception) { this.set('nodejs', 'server'); }
		this.set(Constants.HAS_PARSER, 'parser');
	}
}


export default HistoneGlobal;