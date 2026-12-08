<script lang="ts">
	import { onDestroy, onMount, type Snippet } from 'svelte';

	interface Props {
		buttonClass?: string;
		buttonText?: string;
		icon?: string | SVGElement;
		isIconOnly?: boolean;
		disabled?: boolean;
		menuClass?: string;
		ontoggle?: (detail: { isOpen: boolean }) => void;
		children?: Snippet;
	}

	let {
		buttonClass = 'sd-btn sd-btn-light',
		buttonText = '',
		icon = '',
		isIconOnly = false,
		disabled = false,
		menuClass = '',
		ontoggle,
		children
	}: Props = $props();

	let isOpen = $state(false);
	let dropdownElement: HTMLElement;

	function isSvg(content: string | SVGElement): boolean {
		return typeof content === 'string' && content.trim().startsWith('<svg');
	}

	function toggleDropdown() {
		if (!disabled) {
			isOpen = !isOpen;
			ontoggle?.({ isOpen });
		}
	}

	function closeDropdown() {
		if (isOpen) {
			isOpen = false;
			ontoggle?.({ isOpen });
		}
	}

	function handleClickOutside(event: MouseEvent) {
		if (dropdownElement && !dropdownElement.contains(event.target as Node)) {
			closeDropdown();
		}
	}

	onMount(() => {
		document.addEventListener('click', handleClickOutside, true);
	});

	onDestroy(() => {
		document.removeEventListener('click', handleClickOutside, true);
	});
</script>

<div class="sd-dropdown" bind:this={dropdownElement}>
	<button
		class={buttonClass}
		type="button"
		aria-expanded={isOpen}
		onclick={toggleDropdown}
		{disabled}>
		{#if icon}
			{#if isSvg(icon)}
				<span>{@html icon}</span>
			{:else}
				<i class={icon}></i>
			{/if}
		{/if}
		{#if !isIconOnly && buttonText}
			<span>{buttonText}</span>
		{/if}
		<svg
			class="sd-dd-chevron"
			class:rotated={isOpen}
			width="14"
			height="14"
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
		<ul class="sd-dropdown-menu {menuClass}">
			{@render children?.()}
		</ul>
	{/if}
</div>

<style>
	.sd-dropdown {
		position: relative;
		display: inline-block;
	}
	.sd-dd-chevron {
		transition: transform 0.2s var(--sd-ease);
	}
	.sd-dd-chevron.rotated {
		transform: rotate(180deg);
	}
	.sd-dropdown-menu {
		position: absolute;
		top: calc(100% + 6px);
		left: 0;
		min-width: 160px;
		margin: 0;
		padding: 6px;
		list-style: none;
		background-color: var(--sd-surface);
		border: 1px solid var(--sd-border);
		border-radius: var(--sd-radius-md);
		box-shadow: var(--sd-shadow-lg);
		z-index: 1050;
	}
	.sd-dropdown-menu :global(li > button),
	.sd-dropdown-menu :global(li > a) {
		display: block;
		width: 100%;
		padding: 8px 12px;
		border: none;
		background: transparent;
		color: var(--sd-text);
		font-family: var(--sd-font);
		font-size: 0.875rem;
		text-align: left;
		text-decoration: none;
		border-radius: 8px;
		cursor: pointer;
		transition: background-color 0.15s var(--sd-ease);
	}
	.sd-dropdown-menu :global(li > button:hover),
	.sd-dropdown-menu :global(li > a:hover) {
		background-color: var(--sd-surface-2);
	}
</style>
