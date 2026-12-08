<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		accept?: string;
		multiple?: boolean;
		onFileSelected?: (files: FileList) => void;
		children?: Snippet;
	}

	let {
		accept = '.png, .jpg, .jpeg',
		multiple = true,
		onFileSelected,
		children
	}: Props = $props();

	let fileinput: HTMLInputElement;
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="sd-dropzone" onclick={() => fileinput.click()}>
	<input
		{multiple}
		style="display:none"
		type="file"
		{accept}
		onchange={() => {
			if (onFileSelected && fileinput.files) onFileSelected(fileinput.files);
		}}
		bind:this={fileinput} />
	{#if children}
		{@render children()}
	{:else}
		<svg class="sd-plus-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
			<line x1="12" y1="5" x2="12" y2="19"></line>
			<line x1="5" y1="12" x2="19" y2="12"></line>
		</svg>
	{/if}
</div>

<style>
	.sd-dropzone {
		display: inline-flex;
		justify-content: center;
		align-items: center;
		min-height: 108px;
		min-width: 108px;
		border: 1.5px dashed var(--sd-border-strong);
		background: var(--sd-surface-2);
		border-radius: var(--sd-radius-md);
		padding: 10px;
		cursor: pointer;
		transition: border-color 0.2s var(--sd-ease), background-color 0.2s var(--sd-ease);
	}
	.sd-dropzone:hover {
		border-color: var(--sd-primary);
		background: var(--sd-primary-soft);
	}
	.sd-plus-icon {
		color: var(--sd-text-muted);
	}
	.sd-dropzone:hover .sd-plus-icon {
		color: var(--sd-primary);
	}
</style>
