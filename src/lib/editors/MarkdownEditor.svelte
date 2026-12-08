<script lang="ts">
	import 'vditor/dist/index.css';
	import { onDestroy, onMount } from 'svelte';
	import Vditor from 'vditor';
	import { getDashboardConfig, type ThemeMode } from '../context.svelte.js';

	interface Props {
		value?: string;
		theme?: ThemeMode;
		minHeight?: number;
	}

	let { value = $bindable(''), theme, minHeight = 600 }: Props = $props();

	const config = getDashboardConfig();
	const activeTheme = $derived(theme ?? config.theme);

	let vditor: Vditor | undefined;
	let vditorEle: HTMLDivElement | undefined = $state();

	$effect(() => {
		if (vditor) {
			const vditorTheme = activeTheme === 'dark' ? 'dark' : 'classic';
			vditor.setTheme(vditorTheme, vditorTheme);
		}
	});

	onMount(() => {
		if (vditorEle) {
			vditor = new Vditor(vditorEle, {
				theme: activeTheme === 'dark' ? 'dark' : 'classic',
				minHeight,
				value,
				input: (newValue) => {
					value = newValue;
				}
			});
		}
	});

	onDestroy(() => {
		vditor?.destroy();
	});
</script>

<div bind:this={vditorEle}></div>
