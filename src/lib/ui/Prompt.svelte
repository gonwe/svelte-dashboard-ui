<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getDashboardConfig } from '../context.svelte.js';
	import Dialog from './Dialog.svelte';

	interface Props {
		title?: string;
		confirmText?: string;
		placeholder?: string;
		onsubmit?: (text: string) => void;
		content?: Snippet;
	}

	let {
		title = '本次修改信息',
		confirmText = $bindable(''),
		placeholder = '请说明本次修改',
		onsubmit,
		content
	}: Props = $props();

	const config = getDashboardConfig();
	let dialog: Dialog;

	export const showPrompt = (text?: string) => {
		if (text !== undefined) confirmText = text;
		dialog?.show();
	};

	export const submit = () => {
		if (!confirmText) {
			config.notify.error('请输入修改信息');
		} else {
			onsubmit?.(confirmText);
			hide();
		}
	};

	export function hide() {
		confirmText = '';
		dialog?.hide();
	}
</script>

<Dialog bind:this={dialog} {title}>
	{#if content}
		{@render content()}
	{:else}
		<textarea rows="4" bind:value={confirmText} {placeholder} class="sd-input"></textarea>
	{/if}
	{#snippet footer()}
		<button type="button" class="sd-btn sd-btn-light" onclick={hide}>取消</button>
		<button type="button" class="sd-btn sd-btn-primary" onclick={submit}>提交</button>
	{/snippet}
</Dialog>
