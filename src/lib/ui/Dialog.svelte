<script lang="ts">
	import { onDestroy, onMount, type Snippet } from 'svelte';
	import { fade, scale } from 'svelte/transition';
	import { getDashboardConfig, type ThemeMode } from '../context.svelte.js';

	interface Props {
		title?: string;
		isWideScreen?: boolean;
		bodyStyle?: string;
		onClose?: () => void;
		isModal?: boolean;
		theme?: ThemeMode;
		children?: Snippet;
		footer?: Snippet;
	}

	let {
		title = '标题',
		isWideScreen = false,
		bodyStyle = '',
		onClose,
		isModal = true,
		theme,
		children,
		footer
	}: Props = $props();

	const config = getDashboardConfig();
	const activeTheme = $derived(theme ?? config.theme);

	let isOpen = $state(false);
	let originalOverflow = '';

	export function show() {
		isOpen = true;
	}

	export function hide() {
		isOpen = false;
		onClose?.();
	}

	function lockBodyScroll() {
		if (typeof document === 'undefined') return;
		originalOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
	}

	function unlockBodyScroll() {
		if (typeof document === 'undefined') return;
		document.body.style.overflow = originalOverflow || '';
	}

	function handleBackdropClick(event: MouseEvent) {
		if (event.target === event.currentTarget && !isModal) {
			hide();
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && isOpen) {
			hide();
		}
	}

	function handleClick(event: MouseEvent) {
		const target = event.target as HTMLElement;
		if (target.closest('[data-svelte-dismiss="dialog"]')) {
			hide();
			event.stopPropagation();
		}
	}

	$effect(() => {
		if (isOpen) {
			lockBodyScroll();
		} else {
			unlockBodyScroll();
		}
	});

	onMount(() => {
		window.addEventListener('keydown', handleKeydown);
		return () => {
			window.removeEventListener('keydown', handleKeydown);
			unlockBodyScroll();
		};
	});

	onDestroy(() => {
		unlockBodyScroll();
	});
</script>

{#if isOpen}
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<div
		class="sd-modal-layer"
		data-theme={activeTheme}
		onclick={(e) => {
			handleBackdropClick(e);
			handleClick(e);
		}}
		role="dialog"
		aria-modal="true"
		aria-labelledby="modal-title"
		transition:fade={{ duration: 160 }}>
		<div
			class="sd-modal-content"
			style="{isWideScreen ? 'max-width: 960px;' : ''} {bodyStyle}"
			transition:scale={{ duration: 180, start: 0.96 }}>
			<div class="sd-modal-header">
				<h5 id="modal-title" class="sd-modal-title">{title}</h5>
				<button type="button" class="sd-modal-close" onclick={hide} aria-label="关闭">
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<line x1="18" y1="6" x2="6" y2="18"></line>
						<line x1="6" y1="6" x2="18" y2="18"></line>
					</svg>
				</button>
			</div>
			<div class="sd-modal-body" style={bodyStyle}>
				{#if children}
					{@render children()}
				{:else}
					<p>默认弹窗内容</p>
				{/if}
			</div>
			{#if footer}
				<div class="sd-modal-footer">
					{@render footer()}
				</div>
			{/if}
		</div>
	</div>
{/if}

<style>
	.sd-modal-layer {
		position: fixed;
		inset: 0;
		z-index: 1050;
		background: rgba(15, 23, 42, 0.45);
		backdrop-filter: blur(8px);
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 16px;
	}
	.sd-modal-content {
		background-color: var(--sd-surface);
		color: var(--sd-text);
		border: 1px solid var(--sd-border);
		border-radius: 22px;
		box-shadow: var(--sd-shadow-lg);
		width: 100%;
		max-width: 500px;
		padding: 22px 24px;
		transform-origin: center center;
	}
	.sd-modal-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 14px;
		margin-bottom: 16px;
		border-bottom: 1px solid var(--sd-border);
	}
	.sd-modal-title {
		margin: 0;
		font-size: 1.0625rem;
		font-weight: 600;
		color: var(--sd-text);
	}
	.sd-modal-close {
		width: 32px;
		height: 32px;
		border-radius: 50%;
		border: none;
		background: var(--sd-surface-2);
		color: var(--sd-text-secondary);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		transition: background-color 0.2s var(--sd-ease), color 0.2s var(--sd-ease);
	}
	.sd-modal-close:hover {
		background: var(--sd-danger-soft);
		color: var(--sd-danger);
	}
	.sd-modal-body {
		margin-bottom: 18px;
		max-height: 70vh;
		overflow-y: auto;
		overflow-x: hidden;
		color: var(--sd-text-secondary);
		font-size: 0.9375rem;
		line-height: 1.6;
	}
	.sd-modal-footer {
		display: flex;
		justify-content: flex-end;
		flex-wrap: wrap;
		gap: 10px;
		padding-top: 14px;
		border-top: 1px solid var(--sd-border);
	}
	@media (max-width: 640px) {
		.sd-modal-content {
			padding: 16px 18px;
			border-radius: 18px;
		}
	}
</style>
