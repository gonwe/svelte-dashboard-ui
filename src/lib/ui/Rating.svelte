<script lang="ts">
	interface Props {
		rating?: number;
		maxRating?: number;
	}

	let { rating = $bindable(4.2), maxRating = 5 }: Props = $props();

	const fullStars = $derived(Math.max(0, Math.floor(rating)));
	const halfStar = $derived(rating - fullStars >= 0.5);
	const emptyStars = $derived(Math.max(0, maxRating - fullStars - (halfStar ? 1 : 0)));
</script>

<div class="sd-rating" aria-label={`评分 ${rating} / ${maxRating}`}>
	{#each Array(fullStars) as _}
		<svg class="sd-star filled" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
			<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
		</svg>
	{/each}
	{#if halfStar}
		<svg class="sd-star filled" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
			<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
		</svg>
	{/if}
	{#each Array(emptyStars) as _}
		<svg class="sd-star empty" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
			<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
		</svg>
	{/each}
</div>

<style>
	.sd-rating {
		display: inline-flex;
		align-items: center;
		gap: 3px;
	}
	.sd-star.filled {
		color: #ffb020;
	}
	.sd-star.empty {
		color: var(--sd-text-muted);
		opacity: 0.45;
	}
</style>
