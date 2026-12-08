<script lang="ts">
	import { Bar, type BarOptions } from '@antv/g2plot';
	import { onMount } from 'svelte';

	interface Props {
		data: BarOptions['data'];
		xField: BarOptions['xField'];
		yField: BarOptions['yField'];
		options?: Partial<BarOptions>;
	}

	let { data, xField, yField, options = {} }: Props = $props();

	let chart: HTMLDivElement;
	let barPlot: Bar | undefined;

	function buildOptions(): BarOptions {
		return {
			data,
			xField,
			yField,
			barWidthRatio: 0.8,
			meta: {
				router: { alias: '请求地址' },
				time: { alias: '响应时长' },
				request: { alias: '请求次数' },
				average: { alias: '平均响应' }
			},
			...options
		};
	}

	$effect(() => {
		void data;
		void xField;
		void yField;
		if (barPlot && chart) {
			barPlot.update(buildOptions());
		}
	});

	onMount(() => {
		barPlot = new Bar(chart, buildOptions());
		barPlot.render();
		const timer = setInterval(() => barPlot?.update(buildOptions()), 30000);
		return () => {
			clearInterval(timer);
			barPlot?.destroy();
		};
	});
</script>

<div bind:this={chart}></div>
