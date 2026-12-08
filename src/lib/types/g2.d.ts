declare module 'g2' {
	export const Stat: any;
	export const Frame: any;
	export class Chart {
		constructor(options: Record<string, any>);
		legend(cfg: boolean | string | Record<string, any>, extra?: Record<string, any>): any;
		coord(type: string, cfg?: Record<string, any>): any;
		tooltip(cfg: boolean | Record<string, any>): any;
		createView(): any;
		render(): void;
		destroy(): void;
	}
}
