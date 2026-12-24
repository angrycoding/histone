/**
 * Value together with its state (V_CLEAN, V_DIRTY, V_NORET). Handlers return it
 * when the state is only known after the call, otherwise plain value is enough.
 */
class Result {

	value: any;
	state: number;
	/** value of the {{return}} statement, stops everything up to the closest macro or block */
	isReturn: boolean;

	constructor(value: any, state: number = 0, isReturn = false) {
		this.value = value;
		this.state = state;
		this.isReturn = isReturn;
	}
}

export default Result;
