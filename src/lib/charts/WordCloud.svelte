<script lang="ts">
	import { WordCloud, type WordCloudOptions } from '@antv/g2plot';
	import { onDestroy, onMount } from 'svelte';

	interface Props {
		data?: WordCloudOptions['data'];
		wordField?: string;
		weightField?: string;
		colorField?: string;
		options?: Partial<WordCloudOptions>;
	}

	let {
		data = $bindable([]),
		wordField = 'name',
		weightField = 'value',
		colorField = wordField,
		options: customOptions = {}
	}: Props = $props();

	let element: HTMLElement;
	let loading = $state(false);
	let wordcloud: WordCloud | undefined;

	function buildOptions(): WordCloudOptions {
		return {
			data,
			wordField,
			weightField,
			colorField,
			wordStyle: {
				fontFamily: 'Verdana',
				fontSize: [10, 48],
				rotation: 0
			},
			random: () => 0.5,
			...customOptions
		};
	}

	export async function updateRender(datar?: Record<string, any>[]) {
		if (datar) data = datar;
		loading = true;
		if (element && wordcloud) {
			wordcloud.update({ ...buildOptions(), data });
		}
		loading = false;
	}

	onMount(() => {
		if (element) {
			wordcloud = new WordCloud(element, buildOptions());
			wordcloud.render();
		}
	});

	onDestroy(() => {
		wordcloud?.destroy();
	});
</script>

<div bind:this={element} class={loading ? 'd-sm-none' : 'd-sm-block'}></div>
