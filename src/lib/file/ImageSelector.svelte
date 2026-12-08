<script lang="ts">
	import FileSelector from './FileSelector.svelte';

	interface Props {
		imagePreviewData?: string;
		accept?: string;
		onImageSelected?: (file: File) => void;
	}

	let {
		imagePreviewData = $bindable(''),
		accept = '.png, .jpg, .jpeg',
		onImageSelected
	}: Props = $props();

	function handleFiles(files: FileList) {
		const file = files[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = () => {
			if (typeof reader.result === 'string') {
				imagePreviewData = reader.result;
			}
		};
		reader.readAsDataURL(file);
		onImageSelected?.(file);
	}
</script>

<FileSelector {accept} multiple={false} onFileSelected={handleFiles}>
	{#if imagePreviewData}
		<img class="sd-img-preview" alt="preview" src={imagePreviewData} />
	{:else}
		<svg class="sd-img-placeholder" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
			<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
			<circle cx="8.5" cy="8.5" r="1.5"></circle>
			<polyline points="21 15 16 10 5 21"></polyline>
		</svg>
	{/if}
</FileSelector>

<style>
	.sd-img-preview {
		max-width: 100%;
		max-height: 96px;
		border-radius: 10px;
		object-fit: cover;
	}
	.sd-img-placeholder {
		color: var(--sd-text-muted);
	}
</style>
