<script lang="ts">
	import { Area, type AreaOptions } from '@antv/g2plot';
	import { onMount } from 'svelte';
	import { getDashboardConfig, type ThemeMode } from '../context.svelte.js';
	import { isToday } from '../internal/date.js';

	interface Props {
		data?: Record<string, any>[];
		options?: Partial<AreaOptions>;
		xField?: string;
		yField?: string;
		seriesField?: string;
		isOneDay?: boolean;
		mask?: string | false;
		theme?: ThemeMode;
	}

	let {
		data = [],
		options = {},
		xField = 'type',
		yField = 'value',
		seriesField = '',
		isOneDay = $bindable(false),
		mask = false,
		theme
	}: Props = $props();

	const config = getDashboardConfig();
	const activeTheme = $derived(theme ?? config.theme);

	let charts: HTMLElement;
	let plot: Area | undefined;

	function buildOptions(): AreaOptions {
		return {
			height: 260,
			autoFit: true,
			data,
			xField,
			yField,
			seriesField,
			legend: false,
			smooth: true,
			yAxis: {
				label: {
					formatter: (v: string) => `${v}`.replace(/\d{1,3}(?=(\d{3})+$)/g, (s) => `${s},`)
				}
			},
			xAxis: {
				range: [0, 1],
				tickCount: 18,
				type: 'timeCat',
				mask: mask || (isOneDay ? 'HH:mm' : 'MM-DD HH:mm')
			},
			color: ['#415FFF'],
			...options
		};
	}

	onMount(() => {
		plot = new Area(charts, buildOptions());
		plot.render();
		return () => {
			plot?.destroy();
		};
	});

	export function update(newOptions?: Partial<AreaOptions>) {
		const mergedOptions = { ...buildOptions(), ...newOptions };
		if (mergedOptions.data?.[0]?.time) {
			isOneDay = isToday(mergedOptions.data[0].time);
		}
		plot?.update({
			...mergedOptions,
			xAxis: { mask: mask || (isOneDay ? 'HH:mm' : 'MM-DD HH:mm') }
		});
	}

	export function changeData(nextData: Record<string, any>[]) {
		setTimeout(() => {
			plot?.changeData(nextData);
		});
	}

	$effect(() => {
		const fillColor = activeTheme === 'dark' ? '#c3cbe4' : '#333';
		if (plot) {
			update({ color: [fillColor] });
		}
	});
</script>

<div bind:this={charts}></div>
