<script lang="ts">
	import { Line, type LineOptions } from '@antv/g2plot';
	import { onMount } from 'svelte';
	import { getDashboardConfig, type ThemeMode } from '../context.svelte.js';
	import { formatDateDuration } from '../internal/date.js';
	import { formatNumber } from '../internal/format.js';

	interface Props {
		data?: LineOptions['data'];
		isOneDay?: boolean;
		showFirstArea?: boolean;
		timeMask?: string;
		theme?: ThemeMode;
		options?: Partial<LineOptions>;
	}

	let {
		data = $bindable([]),
		isOneDay = false,
		showFirstArea = false,
		timeMask,
		theme,
		options: customOptions = {}
	}: Props = $props();

	const config = getDashboardConfig();
	const activeTheme = $derived(theme ?? config.theme);
	const resolvedMask = $derived(timeMask ?? (isOneDay ? 'HH:mm' : 'MM-DD HH:mm'));

	let charts: HTMLElement;
	let loading = $state(false);
	let lineInst: Line | undefined;

	function buildOptions(): LineOptions {
		const color = activeTheme === 'dark' ? '#c3cbe4' : '#333';
		return {
			data,
			xField: 'time',
			yField: 'value',
			autoFit: true,
			seriesField: 'category',
			legend: {
				layout: 'horizontal',
				position: 'bottom',
				itemName: {
					style: { fill: color }
				}
			},
			area: {
				style: (item) => {
					if (showFirstArea && data.length > 0 && item.category === data[0].category) {
						return { fillOpacity: 0.15 };
					}
					return { fillOpacity: 0 };
				}
			},
			animation: {
				appear: {
					animation: 'wave-in',
					duration: 800
				}
			},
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
				mask: resolvedMask
			},
			color: ['#415FFF', '#00C2A8', '#7B61FF'],
			...customOptions
		};
	}

	const updateOptions: Record<string, Partial<LineOptions>> = {
		time: {
			yAxis: { label: { formatter: (v: string) => formatDateDuration(Number(v)) } },
			tooltip: {
				customItems: (originalItems) =>
					originalItems.map((e) => ({ ...e, value: formatDateDuration(e.data.value) }))
			}
		},
		rate: {
			yAxis: { label: { formatter: (v: string) => `${(Number(v) * 100).toFixed(0)}%` } },
			tooltip: {
				customItems: (originalItems) =>
					originalItems.map((e) => ({ ...e, value: `${formatNumber(e.data.value * 100)}%` }))
			}
		},
		other: {
			yAxis: { label: { formatter: (v: string) => `${v}`.replace(/\d{1,3}(?=(\d{3})+$)/g, (s) => `${s},`) } },
			tooltip: {
				customItems: (originalItems) =>
					originalItems.map((e) => ({ ...e, title: String(new Date(e.data.time)) }))
			}
		}
	};

	export async function updateRender(datar?: Record<string, any>[], type?: string) {
		if (datar) data = datar;
		loading = true;
		if (lineInst && charts) {
			lineInst.update({ ...buildOptions(), data, ...(type ? updateOptions[type] : {}) });
		}
		loading = false;
	}

	$effect(() => {
		void activeTheme;
		if (lineInst) updateRender();
	});

	onMount(() => {
		if (charts) {
			lineInst = new Line(charts, buildOptions());
			lineInst.render();
		}
		return () => {
			lineInst?.destroy();
		};
	});
</script>

<div bind:this={charts} class={loading ? 'd-sm-none chart-height' : 'd-sm-block chart-height'}></div>

<style>
	.chart-height {
		height: 300px;
	}

	@media (max-width: 768px) {
		.chart-height {
			height: 260px;
		}
	}

	@media (max-width: 576px) {
		.chart-height {
			height: 200px;
		}
	}
</style>
