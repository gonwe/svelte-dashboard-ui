<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { IButton } from '../internal/popup.js';
	import Dialog from './Dialog.svelte';

	interface Props {
		children?: Snippet;
	}

	let { children }: Props = $props();

	let _title = $state('标题');
	let _message = $state('');
	let _buttons = $state<IButton[]>([]);
	let _bodyStyle = $state('');
	let dialog: Dialog;
	let onHideCallback: () => void = () => {};

	export function show(
		title: string,
		message: string,
		buttons: IButton[] = [{ title: '确定', style: 'primary' }],
		bodyStyle = ''
	) {
		_title = title;
		_message = message;
		_buttons = buttons;
		_bodyStyle = bodyStyle;
		dialog?.show();
	}

	export function hide() {
		dialog?.hide();
		onHideCallback();
	}

	export function onHide(callback: () => void) {
		onHideCallback = callback;
	}
</script>

<Dialog bind:this={dialog} title={_title} bodyStyle={_bodyStyle}>
	{#if children}
		{@render children()}
	{:else}
		<div>{@html _message}</div>
	{/if}
	{#snippet footer()}
		{#each _buttons as button}
			<button
				disabled={button.enabled ? !button.enabled() : false}
				onclick={() => (button.onclick ? button.onclick() : hide())}
				type="button"
				class="sd-btn sd-btn-{button.style || 'light'}">
				{button.title}
			</button>
		{/each}
	{/snippet}
</Dialog>
