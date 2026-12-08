<script lang="ts">
	import { Funnel, type FunnelOptions } from '@antv/g2plot';
	import { onMount } from 'svelte';
	import { getDashboardConfig, type ThemeMode } from '../context.svelte.js';

	interface Props {
		data?: Record<string, any>[];
		options?: Partial<FunnelOptions>;
		xField?: string;
		yField?: string;
		theme?: ThemeMode;
	}

	let {
		data = [],
		options = {},
		xField = 'stage',
		yField = 'number',
		theme
	}: Props = $props();

	const config = getDashboardConfig();
	const activeTheme = $derived(theme ?? config.theme);

	let charts: HTMLElement;
	let plot: Funnel | undefined;

	function buildOptions(): FunnelOptions {
		return {
			data,
			xField,
			yField,
			legend: false,
			label: {
				style: {
					opacity: 1,
					stroke: 'rgb(0, 0, 0, 0.75)',
					lineWidth: 2,
					fontSize: 14
				},
				formatter: (datum) => `${datum['stage']}% - ${datum['value']} `
			},
			conversionTag: false,
			tooltip: {
				fields: ['stage', 'number', 'value'],
				formatter: (v) => ({
					name: `百分之${v.stage}`,
					value: v.value
				})
			},
			...options
		};
	}

	onMount(() => {
		plot = new Funnel(charts, buildOptions());
		plot.render();
		return () => {
			plot?.destroy();
		};
	});

	export function update(newOptions?: Partial<FunnelOptions>) {
		const base = buildOptions();
		const fill = activeTheme === 'dark' ? '#c3cbe4' : '#333';
		const legend = base.legend ? { ...base.legend, itemName: { style: { fill } } } : false;
		plot?.update({ ...base, legend, ...newOptions });
	}

	$effect(() => {
		void activeTheme;
		if (plot) update();
	});
</script>

<div bind:this={charts}></div>
