<script lang="ts" generics="T = any">
	import type { Snippet } from 'svelte';
	import Pagination from './Pagination.svelte';

	interface Props {
		items?: T[];
		itemsPerPage?: number;
		current?: number;
		onnavigate?: (detail: { current: number }) => void;
		children?: Snippet<[T[]]>;
	}

	let {
		items = [],
		itemsPerPage = 10,
		current = $bindable(1),
		onnavigate,
		children
	}: Props = $props();

	const pageCount = $derived(Math.ceil(items.length / itemsPerPage) || 1);
	const paginatedItems = $derived(items.slice((current - 1) * itemsPerPage, current * itemsPerPage));
</script>

<div>
	{@render children?.(paginatedItems)}

	<div class="sd-pagination-wrap">
		<Pagination {pageCount} bind:current onnavigate={(page) => onnavigate?.({ current: page })} />
	</div>
</div>

<style>
	.sd-pagination-wrap {
		display: flex;
		justify-content: center;
		margin-top: 16px;
	}
</style>
