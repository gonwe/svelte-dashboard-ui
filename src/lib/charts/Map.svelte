<script lang="ts">
	import * as G2 from 'g2';
	import { onDestroy, onMount } from 'svelte';
	import { getDashboardConfig, type PlatformType } from '../context.svelte.js';

	interface MapData {
		features: any[];
	}

	interface Props {
		data?: { province: string; value: number }[];
		geoData?: MapData | null;
		geoDataUrl?: string;
		platform?: PlatformType;
	}

	let {
		data = [],
		geoData = null,
		geoDataUrl = './static/data/china.json',
		platform
	}: Props = $props();

	const config = getDashboardConfig();
	const activePlatform = $derived(platform ?? config.platform);

	const containerId = `sd-map-${Math.random().toString(36).slice(2, 9)}`;
	let container: HTMLDivElement;
	let chart: G2.Chart | undefined;
	let cachedMapData: MapData | null = null;
	let lastWidth = 0;

	async function loadMapData(): Promise<MapData> {
		const raw: MapData = geoData
			? structuredClone(geoData)
			: await (await fetch(geoDataUrl)).json();

		for (let i = 0; i < raw.features.length; i++) {
			const feature = raw.features[i];
			const province = feature.properties.name;
			let value = 0;
			for (let j = 0; j < data.length; j++) {
				if (data[j].province.includes(province)) {
					value = data[j].value;
					break;
				}
			}
			feature.properties.value = value;
		}
		return raw;
	}

	function createView(mapData: MapData) {
		if (!container) return;
		chart?.destroy();

		const features = mapData.features;
		const bgData = features.map((f) => ({ name: f.properties.name }));
		const userData = features.map((f) => ({
			name: f.properties.name,
			value: f.properties.value
		}));

		const Stat = G2.Stat;
		const isPC = activePlatform === 'PC';
		const chartWidth = Math.max(260, Math.floor(container.clientWidth || (isPC ? 540 : 300)));
		const chartHeight = Math.round(chartWidth * 0.56);
		lastWidth = chartWidth;

		chart = new G2.Chart({
			id: containerId,
			width: chartWidth,
			height: chartHeight,
			plotCfg: {
				margin: isPC ? [0, 72] : [0, 12]
			}
		});
		chart.legend({
			position: isPC ? 'left' : 'right',
			spacingX: 20,
			width: 10,
			height: 80
		});
		chart.legend('value', { title: null });

		const bgView = chart.createView();
		bgView.source(bgData);
		bgView.tooltip(false);
		bgView.polygon().position(Stat.map.region('name', mapData)).color('#fff').style({
			stroke: '#CFDBFF',
			lineWidth: 1
		});

		const userDataView = chart.createView();
		userDataView.source(userData);
		userDataView
			.polygon()
			.position(Stat.map.region('name', mapData))
			.color('value', '#E2E9FF-#3088FF')
			.style({
				stroke: '#F3F3F4',
				lineWidth: 1
			});

		chart.render();
	}

	onMount(() => {
		let resizeTimer: ReturnType<typeof setTimeout> | undefined;
		const observer = new ResizeObserver(() => {
			if (!cachedMapData || !container) return;
			const nextWidth = Math.floor(container.clientWidth);
			if (Math.abs(nextWidth - lastWidth) > 24) {
				clearTimeout(resizeTimer);
				resizeTimer = setTimeout(() => {
					if (cachedMapData) createView(cachedMapData);
				}, 150);
			}
		});

		loadMapData().then((mapData) => {
			cachedMapData = mapData;
			setTimeout(() => {
				createView(mapData);
				if (container) observer.observe(container);
			}, 30);
		});

		return () => {
			clearTimeout(resizeTimer);
			observer.disconnect();
		};
	});

	onDestroy(() => {
		chart?.destroy();
	});
</script>

<div style="width: 100%; overflow: hidden;">
	<div id={containerId} bind:this={container}></div>
</div>
