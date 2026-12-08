<script lang="ts" generics="T = any">
	import type { Snippet } from 'svelte';

	interface Props {
		items?: T[];
		children?: Snippet<[T]>;
	}

	let { items = [], children }: Props = $props();
</script>

{#each items as item}
	{@render children?.(item)}
{/each}
