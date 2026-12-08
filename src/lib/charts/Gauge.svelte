<script lang="ts">
	import { Gauge, type GaugeOptions } from '@antv/g2plot';
	import { onDestroy, onMount } from 'svelte';

	interface Props {
		percent?: number;
		options?: Partial<GaugeOptions>;
	}

	let { percent = 75, options = {} }: Props = $props();

	let charts: HTMLElement;
	let gaugePlot: Gauge | undefined;
	let timer: ReturnType<typeof setInterval> | undefined;

	const normalizedPercent = $derived(percent > 1 ? percent / 100 : percent);

	function buildOptions(): GaugeOptions {
		return {
			percent: normalizedPercent,
			range: {
				ticks: [0, 0.5, 0.8, 1],
				color: ['#00C2A8', '#FF9F1C', '#FF5C77']
			},
			indicator: {},
			statistic: {
				content: {
					style: {
						fontSize: '16px',
						lineHeight: '36px',
						color: '#415FFF'
					}
				}
			},
			...options
		};
	}

	export function updateChart() {
		gaugePlot?.update(buildOptions());
	}

	onMount(() => {
		gaugePlot = new Gauge(charts, buildOptions());
		gaugePlot.render();
		timer = setInterval(() => {
			updateChart();
		}, 3000);
	});

	onDestroy(() => {
		if (timer) clearInterval(timer);
		gaugePlot?.destroy();
	});
</script>

<div bind:this={charts} style="height: 120px"></div>
