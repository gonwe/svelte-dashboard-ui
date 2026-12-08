<script lang="ts">
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { onMount, type Snippet } from 'svelte';

	interface Props {
		title: string;
		padding?: string;
		defaultOpen?: boolean;
		persistState?: boolean;
		children?: Snippet;
	}

	let {
		title,
		padding = '',
		defaultOpen = true,
		persistState = true,
		children
	}: Props = $props();

	let isOpen = $state(defaultOpen);
	const idSafeTitle = $derived(title.toLowerCase().replace(/\s+/g, '-'));

	onMount(() => {
		if (!persistState) return;
		const savedState = localStorage.getItem(`accordion-${idSafeTitle}`);
		if (savedState !== null) {
			try {
				isOpen = JSON.parse(savedState);
			} catch {
				// ignore invalid cache
			}
		}
	});

	function toggle() {
		isOpen = !isOpen;
		if (!persistState) return;
		const expiryTime = Date.now() + 30 * 60 * 1000;
		localStorage.setItem(`accordion-${idSafeTitle}`, JSON.stringify(isOpen));
		localStorage.setItem(`accordion-${idSafeTitle}-expiry`, expiryTime.toString());
	}
</script>

<div class="sd-accordion {padding}">
	<button
		type="button"
		class="sd-accordion-trigger"
		onclick={toggle}
		aria-expanded={isOpen}
		aria-controls={`collapse-${idSafeTitle}`}>
		<span>{title}</span>
		<svg
			class="sd-acc-icon"
			class:rotate={isOpen}
			width="16"
			height="16"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round">
			<polyline points="6 9 12 15 18 9"></polyline>
		</svg>
	</button>
	{#if isOpen}
		<div id={`collapse-${idSafeTitle}`} class="sd-accordion-body" transition:fly={{ y: -8, duration: 200, easing: cubicOut }}>
			{@render children?.()}
		</div>
	{/if}
</div>

<style>
	.sd-accordion {
		background-color: var(--sd-surface);
		border: 1px solid var(--sd-border);
		border-radius: var(--sd-radius-lg);
		box-shadow: var(--sd-shadow-sm);
		overflow: hidden;
	}
	.sd-accordion-trigger {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 16px 22px;
		background: transparent;
		border: none;
		color: var(--sd-text);
		font-family: var(--sd-font);
		font-size: 0.95rem;
		font-weight: 600;
		cursor: pointer;
		text-align: left;
		transition: background-color 0.2s var(--sd-ease);
	}
	.sd-accordion-trigger:hover {
		background-color: var(--sd-surface-hover);
	}
	.sd-acc-icon {
		color: var(--sd-text-muted);
		transition: transform 0.25s var(--sd-ease);
	}
	.sd-acc-icon.rotate {
		transform: rotate(180deg);
	}
	.sd-accordion-body {
		padding: 0 22px 18px 22px;
		color: var(--sd-text-secondary);
		border-top: 1px solid var(--sd-border);
		padding-top: 14px;
	}
</style>
