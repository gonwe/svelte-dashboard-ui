<script lang="ts">
	import { getDashboardConfig, type PlatformType } from '../context.svelte.js';
	import DatePicker from './DatePicker.svelte';
	import MobileDatePicker from './MobileDatePicker.svelte';

	interface Props {
		startTime?: string;
		endTime?: string;
		platform?: PlatformType;
		style?: string;
		onchange?: (detail: { startTime: string; endTime: string; origin?: any }) => void;
	}

	let {
		startTime = $bindable(''),
		endTime = $bindable(''),
		platform,
		style = '',
		onchange
	}: Props = $props();

	const config = getDashboardConfig();
	const activePlatform = $derived(platform ?? config.platform);
</script>

{#if activePlatform === 'PC'}
	<DatePicker bind:startTime bind:endTime {onchange} />
{:else}
	<MobileDatePicker bind:startTime bind:endTime {onchange} {style} />
{/if}
