<script lang="ts">
	import type { Snippet } from 'svelte';

	export interface TabPage {
		title: string;
		icon?: string;
		field?: string;
	}

	interface Props {
		pages?: TabPage[];
		current?: TabPage;
		justified?: boolean;
		onchange?: (page: TabPage) => void;
		extra?: Snippet;
		children?: Snippet;
	}

	let {
		pages = [],
		current = $bindable(pages[0]),
		justified = false,
		onchange,
		extra,
		children
	}: Props = $props();

	function handleClick(event: MouseEvent, tabValue: TabPage) {
		event.preventDefault();
		current = tabValue;
		onchange?.(tabValue);
	}
</script>

<div class="sd-tabs-wrap">
	<ul class="sd-tabs" class:justified role="tablist">
		{#each pages as page, i}
			<li class="sd-tab-item" data-index={i}>
				<a
					onclick={(e) => handleClick(e, page)}
					href={`#page-${page.title}`}
					class="sd-tab-link"
					class:active={current === page}
					role="tab"
					aria-selected={current === page}>
					{#if page.icon}
						<i class={page.icon}></i>
					{/if}
					<span>{page.title}</span>
				</a>
			</li>
		{/each}
		{@render extra?.()}
	</ul>
</div>

{@render children?.()}

<style>
	.sd-tabs-wrap {
		display: flex;
		align-items: center;
	}
	.sd-tabs {
		display: flex;
		align-items: center;
		list-style: none;
		margin: 0;
		padding: 4px;
		gap: 4px;
		background-color: var(--sd-surface-2);
		border: 1px solid var(--sd-border);
		border-radius: var(--sd-radius-pill);
		max-width: 100%;
		overflow-x: auto;
		scrollbar-width: none;
	}
	.sd-tabs::-webkit-scrollbar {
		display: none;
	}
	.sd-tabs.justified {
		width: 100%;
	}
	.sd-tabs.justified .sd-tab-item {
		flex: 1;
	}
	.sd-tab-link {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 6px;
		padding: 8px 18px;
		border-radius: var(--sd-radius-pill);
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--sd-text-secondary);
		text-decoration: none;
		white-space: nowrap;
		transition:
			background-color 0.2s var(--sd-ease),
			color 0.2s var(--sd-ease),
			box-shadow 0.2s var(--sd-ease);
	}
	.sd-tab-link:hover:not(.active) {
		color: var(--sd-text);
	}
	.sd-tab-link.active {
		background-color: var(--sd-surface);
		color: var(--sd-primary);
		font-weight: 600;
		box-shadow: var(--sd-shadow-sm);
	}
</style>
