import HistoneArray from './Array';
import Constants from '../Constants';


class HistoneGlobal extends HistoneArray {
	constructor() {
		super();
		this.set(Constants.VERSION, 'version');
		this.set(typeof window === 'undefined' ? 'nodejs' : 'browser', 'server');
	}
}


export default HistoneGlobal;