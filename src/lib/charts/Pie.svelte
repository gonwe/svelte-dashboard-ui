<script lang="ts">
	import { Pie, type PieOptions } from '@antv/g2plot';
	import { onDestroy, onMount } from 'svelte';
	import { getDashboardConfig, type ThemeMode } from '../context.svelte.js';

	interface Props {
		data?: Record<string, any>[];
		options?: Partial<PieOptions>;
		legend?: PieOptions['legend'];
		labelColor?: string;
		percent?: number;
		colorField?: string;
		angleField?: string;
		theme?: ThemeMode;
		onelementclick?: (item: any) => void;
	}

	let {
		data = [],
		options = {},
		legend = false,
		labelColor,
		percent = 1,
		colorField = 'type',
		angleField = 'value',
		theme,
		onelementclick
	}: Props = $props();

	const config = getDashboardConfig();
	const activeTheme = $derived(theme ?? config.theme);
	const resolvedLabelColor = $derived(labelColor ?? (activeTheme === 'dark' ? '#c3cbe4' : '#333'));

	let charts: HTMLElement;
	let piePlot: Pie | undefined;

	function buildOptions(): PieOptions {
		const style = { fill: resolvedLabelColor };
		const resolvedLegend = legend ? { ...legend, itemName: { style } } : false;
		return {
			appendPadding: 10,
			data,
			colorField,
			angleField,
			radius: 0.8,
			label: {
				type: 'outer',
				style,
				formatter: (d) =>
					d.percent > percent / 100 ? `${d[colorField]} ${(d.percent * 100).toFixed(2)}%` : ''
			},
			legend: resolvedLegend,
			interactions: [{ type: 'element-active' }],
			...options
		};
	}

	onMount(() => {
		piePlot = new Pie(charts, buildOptions());
		piePlot.render();
		piePlot.on('element:click', (args: { data?: { data?: any } }) => {
			if (args.data?.data !== undefined) {
				onelementclick?.(args.data.data);
			}
		});
	});

	$effect(() => {
		void resolvedLabelColor;
		if (piePlot) update();
	});

	onDestroy(() => {
		piePlot?.destroy();
	});

	export function update(newOptions?: Partial<PieOptions>) {
		piePlot?.update({ ...buildOptions(), ...newOptions } as PieOptions);
	}

	export function destroy() {
		piePlot?.destroy();
	}
</script>

<div bind:this={charts}></div>
