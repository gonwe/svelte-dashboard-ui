<script lang="ts">
	interface Props {
		pageCount?: number;
		current?: number;
		onnavigate?: (page: number) => void;
	}

	let {
		pageCount = 20,
		current = $bindable(1),
		onnavigate
	}: Props = $props();

	function buildArr(c: number, n: number): (number | string)[] {
		if (n <= 7) {
			return Array.from({ length: n }, (_, i) => i + 1);
		}
		if (c < 3 || c > n - 2) {
			return [1, 2, 3, '...', n - 2, n - 1, n];
		}
		return [1, '...', c - 1, c, c + 1, '...', n];
	}

	const pages = $derived(buildArr(current, pageCount));

	function setCurrent(i: number | string) {
		if (typeof i !== 'number' || Number.isNaN(i)) return;
		current = i;
		onnavigate?.(current);
	}
</script>

<nav aria-label="Pagination">
	<ul class="sd-pagination">
		<li>
			<button
				type="button"
				disabled={current <= 1}
				onclick={() => current > 1 && setCurrent(current - 1)}
				class="sd-page-btn"
				aria-label="上一页">
				<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<polyline points="15 18 9 12 15 6"></polyline>
				</svg>
			</button>
		</li>

		{#each pages as page}
			<li>
				<button
					type="button"
					class="sd-page-btn"
					class:active={page === current}
					class:ellipsis={page === '...'}
					disabled={page === '...'}
					onclick={() => setCurrent(page)}>
					{page}
				</button>
			</li>
		{/each}

		<li>
			<button
				type="button"
				disabled={current >= pageCount}
				onclick={() => current < pageCount && setCurrent(current + 1)}
				class="sd-page-btn"
				aria-label="下一页">
				<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<polyline points="9 18 15 12 9 6"></polyline>
				</svg>
			</button>
		</li>
	</ul>
</nav>

<style>
	.sd-pagination {
		display: inline-flex;
		align-items: center;
		list-style: none;
		margin: 0;
		padding: 0;
		gap: 6px;
		flex-wrap: wrap;
	}
	.sd-page-btn {
		min-width: 34px;
		height: 34px;
		padding: 0 10px;
		border-radius: var(--sd-radius-pill);
		border: 1px solid transparent;
		background-color: var(--sd-surface-2);
		color: var(--sd-text-secondary);
		font-family: var(--sd-font);
		font-size: 0.8125rem;
		font-weight: 500;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		transition:
			background-color 0.2s var(--sd-ease),
			color 0.2s var(--sd-ease),
			box-shadow 0.2s var(--sd-ease);
	}
	.sd-page-btn:hover:not(:disabled):not(.active) {
		background-color: var(--sd-surface-hover);
		color: var(--sd-text);
	}
	.sd-page-btn.active {
		background-color: var(--sd-primary);
		color: #ffffff;
		font-weight: 600;
		box-shadow: 0 4px 12px rgba(65, 95, 255, 0.28);
	}
	.sd-page-btn.ellipsis {
		background: transparent;
		cursor: default;
	}
	.sd-page-btn:disabled:not(.ellipsis) {
		opacity: 0.4;
		cursor: not-allowed;
	}
</style>
