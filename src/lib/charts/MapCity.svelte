<script lang="ts">
	import * as G2 from 'g2';
	import { onDestroy } from 'svelte';
	import { getDashboardConfig, type PlatformType } from '../context.svelte.js';

	interface MapData {
		features: any[];
	}

	interface CityData {
		city: string;
		value: number;
	}

	interface CityInfo {
		name: string;
		value?: number;
		long: number | string;
		lant: number | string;
	}

	interface Props {
		data?: CityData[];
		geoData?: MapData | null;
		cityData?: CityInfo[] | null;
		geoDataUrl?: string;
		cityDataUrl?: string;
		platform?: PlatformType;
	}

	let {
		data = [],
		geoData = null,
		cityData = null,
		geoDataUrl = './static/data/world.geo.json',
		cityDataUrl = './static/data/china-pm.json',
		platform
	}: Props = $props();

	const config = getDashboardConfig();
	const activePlatform = $derived(platform ?? config.platform);

	const containerId = `sd-map-city-${Math.random().toString(36).slice(2, 9)}`;
	let container: HTMLDivElement;
	let chart: G2.Chart | undefined;

	async function loadWorldMap(): Promise<MapData> {
		if (geoData) return geoData;
		const response = await fetch(geoDataUrl);
		return response.json();
	}

	async function loadCityMap(): Promise<CityInfo[]> {
		if (cityData) return cityData;
		const response = await fetch(cityDataUrl);
		return response.json();
	}

	function createView(worldMap: MapData, points: Record<string, any>[]) {
		if (!container) return;
		chart?.destroy();

		const Stat = G2.Stat;
		const isPC = activePlatform === 'PC';
		const map = worldMap.features.map((f) => ({ name: f.properties.name }));
		const chartWidth = Math.max(260, Math.floor(container.clientWidth || (isPC ? 540 : 300)));
		const chartHeight = Math.round(chartWidth * 0.58);

		chart = new G2.Chart({
			id: containerId,
			width: chartWidth,
			height: chartHeight,
			plotCfg: {
				margin: isPC ? [0, 72] : [0, 12]
			}
		});
		chart.legend(false);
		chart.coord('map', {
			projection: 'albers',
			basic: [110, 0, 25, 47],
			max: [16.573, -13.613],
			min: [-27.187, -49.739]
		});
		chart.tooltip({
			offset: 10,
			title: null
		});

		const bgView = chart.createView();
		bgView.source(map);
		bgView.tooltip(false);
		bgView.axis(false);
		bgView
			.polygon()
			.position(Stat.map.region('name', worldMap))
			.color('name', (val: string) => (val === 'China' ? '#E6EAF1' : '#00000000'));

		const pointView = chart.createView();
		pointView.source(points);
		pointView
			.point()
			.position(Stat.map.location('long*lant'))
			.size('人数', 10, 1)
			.color('人数', '#B3CCFF-#207FFF')
			.tooltip('城市*人数')
			.shape('circle')
			.style({
				shadowBlur: 3,
				shadowColor: '#1564CE'
			});

		chart.render();
	}

	$effect(() => {
		const currentData = data;
		Promise.all([loadWorldMap(), loadCityMap()]).then(([worldMap, cityMapData]) => {
			const cityMap = new Map<string, CityInfo>();
			cityMapData.forEach((obj) => cityMap.set(obj.name, obj));

			const result = currentData.map((obj1) => {
				const cityName = obj1.city.replace('市', '');
				const obj2 = cityMap.get(cityName);
				return {
					城市: obj1.city,
					人数: obj1.value,
					long: obj2?.long || '',
					lant: obj2?.lant || ''
				};
			});

			requestAnimationFrame(() => {
				createView(worldMap, result);
			});
		});
	});

	onDestroy(() => {
		chart?.destroy();
	});
</script>

<div style="width: 100%; overflow: hidden;">
	<div id={containerId} bind:this={container}></div>
</div>
