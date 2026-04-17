import HistoneArray from './Array';
import Constants from '../Constants';


class HistoneGlobal extends HistoneArray {
	constructor() {
		super();
		this.set(Constants.VERSION, 'version');
		// @ts-ignore
		try { this.set(this === window && 'browser', 'server'); }
		catch (exception) { this.set('nodejs', 'server'); }
	}
}


export default HistoneGlobal;