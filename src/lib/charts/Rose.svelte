<script lang="ts">
	import { Rose, type RoseOptions } from '@antv/g2plot';
	import { onDestroy, onMount } from 'svelte';

	interface Props {
		data?: Record<string, any>[];
		options?: Partial<RoseOptions>;
		xField?: string;
		yField?: string;
	}

	let {
		data = [],
		options = {},
		xField = 'value',
		yField = 'value'
	}: Props = $props();

	let charts: HTMLElement;
	let rosePlot: Rose | undefined;

	function buildOptions(): RoseOptions {
		return {
			data,
			xField,
			yField,
			seriesField: xField,
			radius: 0.9,
			label: {
				offset: -15
			},
			...options
		};
	}

	export function update(newOptions?: Partial<RoseOptions>) {
		rosePlot?.update({ ...buildOptions(), ...newOptions });
	}

	export function destroy() {
		rosePlot?.destroy();
	}

	onMount(() => {
		rosePlot = new Rose(charts, buildOptions());
		rosePlot.render();
	});

	onDestroy(() => {
		rosePlot?.destroy();
	});
</script>

<div bind:this={charts}></div>
