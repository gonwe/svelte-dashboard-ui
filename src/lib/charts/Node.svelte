<script lang="ts">
	import { Bar, type BarOptions } from '@antv/g2plot';
	import { onDestroy, onMount } from 'svelte';

	interface Props {
		data?: Record<string, any>[];
		options?: Partial<BarOptions>;
		xField?: string;
		yField?: string;
		seriesField?: string;
	}

	let {
		data = $bindable([]),
		options = {},
		xField = 'value',
		yField = 'type',
		seriesField = 'name'
	}: Props = $props();

	let charts: HTMLElement;
	let stackedBarPlot: Bar | undefined;

	function buildOptions(): BarOptions {
		return {
			data,
			isStack: true,
			xField,
			yField,
			seriesField,
			height: 160,
			autoFit: false,
			xAxis: false,
			yAxis: false,
			label: false,
			legend: {
				position: 'bottom',
				offsetX: 8,
				maxRow: 2,
				itemValue: {
					formatter: (_text: any, item: any) => {
						const items = data.filter((d) => d.name === item.name);
						return items[0]?.mask;
					},
					style: {
						opacity: 0.85
					}
				}
			},
			tooltip: {
				fields: ['mask', 'number', 'value', 'name'],
				formatter: (v) => ({
					name: `${v.name}`,
					value: v.mask
				})
			},
			...options
		};
	}

	onMount(() => {
		stackedBarPlot = new Bar(charts, buildOptions());
		stackedBarPlot.render();
	});

	export function update(newOptions?: Partial<BarOptions>) {
		if (newOptions?.data) data = newOptions.data;
		stackedBarPlot?.update({ ...buildOptions(), ...newOptions });
	}

	onDestroy(() => {
		stackedBarPlot?.destroy();
	});
</script>

<div bind:this={charts}></div>
