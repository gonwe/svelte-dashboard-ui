<script lang="ts">
	import { Progress, type ProgressOptions } from '@antv/g2plot';
	import { onDestroy, onMount } from 'svelte';

	interface Props {
		percent: number;
		height?: number;
		width?: number;
		color?: [string, string];
		options?: Partial<ProgressOptions>;
	}

	let {
		percent,
		height = 15,
		width,
		color = ['#415FFF', '#E8EDF3'],
		options = {}
	}: Props = $props();

	let chart: HTMLDivElement;
	let progress: Progress | undefined;

	function buildOptions(): ProgressOptions {
		return {
			height,
			autoFit: width === undefined,
			...(width !== undefined ? { width } : {}),
			percent,
			color,
			...options
		};
	}

	onMount(() => {
		if (chart) {
			progress = new Progress(chart, buildOptions());
			progress.render();
		}
	});

	$effect(() => {
		void percent;
		progress?.update(buildOptions());
	});

	onDestroy(() => {
		progress?.destroy();
	});
</script>

<div bind:this={chart}></div>
