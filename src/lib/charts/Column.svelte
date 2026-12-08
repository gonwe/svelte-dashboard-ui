<script lang="ts">
	import { Column, type ColumnOptions } from '@antv/g2plot';
	import { onMount } from 'svelte';
	import { getDashboardConfig, type ThemeMode } from '../context.svelte.js';

	interface Props {
		data?: Record<string, any>[];
		options?: Partial<ColumnOptions>;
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
		seriesField = '',
		theme
	}: Props = $props();

	const config = getDashboardConfig();
	const activeTheme = $derived(theme ?? config.theme);

	let charts: HTMLElement;
	let columnPlot: Column | undefined;

	function buildOptions(): ColumnOptions {
		return {
			data,
			xField,
			yField,
			seriesField,
			minColumnWidth: 20,
			maxColumnWidth: 40,
			...options
		};
	}

	export function update(newOptions?: Partial<ColumnOptions>) {
		columnPlot?.update({ ...buildOptions(), ...newOptions });
	}

	$effect(() => {
		void activeTheme;
		if (columnPlot) update();
	});

	onMount(() => {
		columnPlot = new Column(charts, buildOptions());
		columnPlot.render();
		return () => {
			columnPlot?.destroy();
		};
	});
</script>

<div bind:this={charts}></div>
