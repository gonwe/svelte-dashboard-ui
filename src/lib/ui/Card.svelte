<script lang="ts">
	import type { Snippet } from 'svelte';
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';

	interface Props {
		title?: string;
		titleSvgIcon?: string | null;
		desc?: string;
		expandable?: boolean;
		defaultExpanded?: boolean;
		ontoggle?: (detail: { expanded: boolean }) => void;
		header?: Snippet;
		extend?: Snippet;
		children?: Snippet;
	}

	let {
		title = '',
		titleSvgIcon = null,
		desc = '',
		expandable = true,
		defaultExpanded = true,
		ontoggle,
		header,
		extend,
		children
	}: Props = $props();

	let isExpanded = $state(defaultExpanded);

	function toggle(event: MouseEvent) {
		if (event.target !== event.currentTarget) return;
		if (expandable) {
			isExpanded = !isExpanded;
			ontoggle?.({ expanded: isExpanded });
		}
	}

	function handleHeaderClick(event: MouseEvent) {
		if (!expandable) {
			event.stopPropagation();
		}
	}
</script>

<div class="sd-card">
	<!-- svelte-ignore a11y_interactive_supports_focus -->
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<div
		class="sd-card-header"
		class:is-expandable={expandable}
		role="button"
		onclick={toggle}>
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div class="sd-card-title-wrap" onclick={handleHeaderClick}>
			{#if header}
				{@render header()}
			{:else}
				<div class="sd-card-title-row">
					{#if titleSvgIcon}
						<span class="sd-card-icon">{@html titleSvgIcon}</span>
					{/if}
					<span class="sd-card-title">{title}</span>
					{#if desc}
						<span class="sd-card-desc">{desc}</span>
					{/if}
					{#if expandable}
						<svg
							class="sd-chevron"
							class:rotated={!isExpanded}
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round">
							<polyline points="18 15 12 9 6 15"></polyline>
						</svg>
					{/if}
				</div>
			{/if}
		</div>

		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div onclick={handleHeaderClick}>
			{@render extend?.()}
		</div>
	</div>

	{#if isExpanded}
		<div class="sd-card-body" transition:fly={{ y: -8, duration: 240, easing: cubicOut }}>
			{@render children?.()}
		</div>
	{/if}
</div>

<style>
	.sd-card {
		background-color: var(--sd-surface);
		border: 1px solid var(--sd-border);
		border-radius: var(--sd-radius-lg);
		box-shadow: var(--sd-shadow-sm);
		overflow: hidden;
		transition: box-shadow 0.25s var(--sd-ease), border-color 0.25s var(--sd-ease);
	}
	.sd-card:hover {
		box-shadow: var(--sd-shadow-md);
	}
	.sd-card-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 16px 22px;
		border-bottom: 1px solid var(--sd-border);
	}
	.sd-card-header.is-expandable {
		cursor: pointer;
	}
	.sd-card-title-row {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	.sd-card-title {
		font-size: 1rem;
		font-weight: 600;
		color: var(--sd-text);
		letter-spacing: -0.01em;
	}
	.sd-card-desc {
		font-size: 0.8125rem;
		color: var(--sd-text-muted);
	}
	.sd-chevron {
		color: var(--sd-text-muted);
		transition: transform 0.25s var(--sd-ease);
	}
	.sd-chevron.rotated {
		transform: rotate(180deg);
	}
	.sd-card-body {
		padding: 20px 22px;
		color: var(--sd-text);
	}
	@media screen and (max-width: 768px) {
		.sd-card-header {
			padding: 14px 16px;
		}
		.sd-card-body {
			padding: 16px;
		}
	}
</style>
