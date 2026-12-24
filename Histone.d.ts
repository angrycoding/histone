declare namespace Histone {

	/** Return type markers, see R_JS, R_HISTONE, R_STRING and R_SELF. */
	interface ReturnType { }

	/** Value together with its state: V_CLEAN, V_DIRTY or V_NORET. */
	interface Result<T = any> {
		value: T;
		state: number;
	}

	/**
	 * Returns the value, its promise, or `Histone.Result` when the state is only known after the call.
	 * Conversions (toString, toJSON, toBoolean, toNumber and M_TOJS) must be synchronous.
	 */
	type Method = (self: any, args: any[], scope: any) => any;

	interface Prototype { prototype: any; }

	interface HistoneArray {
		map(iterator: (value: any, key: string) => any): HistoneArray;
		isMap(): boolean;
		isArray(): boolean;
		getLength(): number;
		has(key: string | number): boolean;
		get(key: string | number): any;
		set(value: any, key?: string | number): any;
		concat(...others: HistoneArray[]): HistoneArray;
		clone(): HistoneArray;
		getFirst(): any;
		getLast(): any;
		getValues(): any[];
		getKeys(): string[];
	}

	interface HistoneDate extends HistoneArray {
		toJavaScript(): globalThis.Date;
	}

	interface HistoneMacro {
		bind(args: any[]): HistoneMacro;
		clone(): HistoneMacro;
		call(args: any[], scope?: any): Promise<Result>;
	}

	interface Template {
		getBaseURI(): string;
		/** Returns parsed template, it can be serialized into JSON and passed back to Histone(). */
		getAST(): any;
		/**
		 * Renders the template. Arguments are the value of `this` and the return type, in any order.
		 */
		render<T = any>(...args: any[]): Promise<T>;
		/** Same as render, but also returns the state, result with V_DIRTY state must not be cached. */
		renderWithState<T = any>(...args: any[]): Promise<Result<T>>;
	}

	/** Thrown by Histone() when the template can't be parsed. */
	interface SyntaxError extends Error {
		name: 'HistoneSyntaxError';
		baseURI: string;
		lineNumber: number;
	}

	interface RequestProps {
		method: 'GET' | 'POST';
		cache: boolean;
		data?: any;
	}

	/** Returns contents of the resource or its promise. */
	type ResourceLoader = (uri: string, props: RequestProps) => any;

	interface Static {

		(template: string | any[] | Template, baseURI?: string): Template;

		readonly version: string;

		readonly R_JS: ReturnType;
		readonly R_HISTONE: ReturnType;
		readonly R_STRING: ReturnType;
		readonly R_SELF: ReturnType;

		readonly M_GET: string;
		readonly M_CALL: string;
		readonly M_TOJS: string;

		readonly V_CLEAN: number;
		readonly V_DIRTY: number;
		readonly V_NORET: number;

		toJSON(value: any): string;
		toString(value?: any): string;
		toNumber(value: any): number | undefined;
		toNumber<T>(value: any, fallback: T): number | T;
		toBoolean(value: any): boolean;
		toJavaScript(value: any): any;
		toHistone(value: any): any;

		register(prototype: any, name: string, value: Method | any, ...options: any[]): boolean;
		unregister(prototype: any, name: string): boolean;
		invoke(value: any, method: string | [prototype: any, name: string], ...args: any[]): Promise<any>;
		/** Throws if the method is asynchronous, use it in toString and other conversions. */
		invokeSync(value: any, method: string | [prototype: any, name: string], ...args: any[]): any;

		readonly global: HistoneArray;
		readonly Base: Prototype;
		readonly Undefined: Prototype;
		readonly Null: Prototype;
		readonly Boolean: BooleanConstructor;
		readonly Number: NumberConstructor;
		readonly String: StringConstructor;
		readonly RegExp: RegExpConstructor;
		readonly Array: { new(): HistoneArray; prototype: HistoneArray; };
		readonly Date: { new(date?: globalThis.Date, offset?: string): HistoneDate; new(offset: string): HistoneDate; prototype: HistoneDate; };
		readonly Macro: { new(params?: any[], body?: any, scope?: any): HistoneMacro; prototype: HistoneMacro; };
		readonly Global: Prototype;
		readonly Result: { new <T>(value: T, state?: number): Result<T>; };

		setLanguage(language: string): void;
		setCache(enabled: boolean): void;
		clearCache(): void;
		setResourceLoader(loader: ResourceLoader): void;
		loadText(uri: string, ...options: any[]): Promise<any>;
		loadJSON(uri: string, ...options: any[]): Promise<any>;
		require(uri: string, ...options: any[]): Promise<any>;
	}
}

declare const Histone: Histone.Static;

export default Histone;
