<script lang="ts">
	import { Line, type LineOptions } from '@antv/g2plot';
	import { onMount } from 'svelte';
	import { getDashboardConfig, type ThemeMode } from '../context.svelte.js';

	interface Props {
		data?: Record<string, any>[];
		options?: Partial<LineOptions>;
		xField?: string;
		yField?: string;
		seriesField?: string;
		theme?: ThemeMode;
	}

	let {
		data = [],
		options = {},
		xField = 'type',
		yField = 'value',
		seriesField = 'Field',
		theme
	}: Props = $props();

	const config = getDashboardConfig();
	const activeTheme = $derived(theme ?? config.theme);

	let charts: HTMLElement;
	let plot: Line | undefined;

	function buildOptions(): LineOptions {
		const fill = activeTheme === 'dark' ? '#c3cbe4' : '#333';
		return {
			autoFit: false,
			data,
			xField,
			yField,
			seriesField,
			legend: {
				position: 'bottom',
				itemName: { style: { fill } }
			},
			smooth: true,
			yAxis: {
				label: {
					formatter: (v: string) => `${v}`.replace(/\d{1,3}(?=(\d{3})+$)/g, (s) => `${s},`)
				}
			},
			...options
		};
	}

	export function update(newOptions?: Partial<LineOptions>) {
		plot?.update({ ...buildOptions(), ...newOptions });
	}

	$effect(() => {
		void activeTheme;
		if (plot) update();
	});

	onMount(() => {
		plot = new Line(charts, buildOptions());
		plot.render();
		return () => {
			plot?.destroy();
		};
	});
</script>

<div bind:this={charts}></div>
