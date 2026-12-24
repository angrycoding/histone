import Utils from '../Utils';
import HistoneArray from './Array';

class HistoneDate extends HistoneArray {

	constructor(...args: any[]) {
		super();

		const date = Utils.dateOffset((
			args[0] instanceof Date ?
				args.shift() : new Date
		), args.shift());

		this.set(date.getDate(), 'day');
		this.set(date.getMonth() + 1, 'month');
		this.set(date.getFullYear(), 'year');
		this.set(date.getHours(), 'hour');
		this.set(date.getMinutes(), 'minute');
		this.set(date.getSeconds(), 'second');
	}

	toJavaScript() {

		var result = new Date();
		// set year, month and day at once, otherwise the result depends on the current day:
		// on the 31st setMonth(1) overflows into March
		result.setFullYear(this.get('year'), this.get('month') - 1, this.get('day'));
		result.setHours(this.get('hour'), this.get('minute'), this.get('second'), 0);
		return result;


	};
}

export default HistoneDate;