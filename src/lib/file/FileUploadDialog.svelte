<script lang="ts">
	import { getDashboardConfig } from '../context.svelte.js';
	import Dialog from '../ui/Dialog.svelte';

	interface Props {
		title?: string;
		accept?: string;
		params?: Record<string, any>;
		uploadHandler: (file: File, params?: Record<string, any>) => Promise<any>;
		onsuccess?: (result: any) => void;
		onerror?: (error: any) => void;
		onclose?: () => void;
	}

	let {
		title = '上传文件',
		accept = '',
		params = {},
		uploadHandler,
		onsuccess,
		onerror,
		onclose
	}: Props = $props();

	const config = getDashboardConfig();

	let dialogRef: Dialog;
	let fileInput: HTMLInputElement;
	let uploading = $state(false);
	let progress = $state(0);
	let status = $state('');
	let dragOver = $state(false);
	let fileName = $state('');

	function triggerFile() {
		fileInput?.click();
	}

	function handleDragOver(e: DragEvent) {
		e.preventDefault();
		dragOver = true;
	}

	function handleDragLeave() {
		dragOver = false;
	}

	function handleDrop(e: DragEvent) {
		e.preventDefault();
		dragOver = false;
		const files = e.dataTransfer?.files;
		if (files && files.length > 0) {
			handleFiles(files[0]);
		}
	}

	function handleFileChange(event: Event) {
		const files = (event.target as HTMLInputElement).files;
		if (!files || files.length === 0) return;
		handleFiles(files[0]);
	}

	async function handleFiles(file: File) {
		fileName = file.name;
		uploading = true;
		progress = 0;
		status = '';
		try {
			const result = await uploadHandler(file, params);
			progress = 100;
			uploading = false;
			status = '上传成功';
			config.notify.success('上传成功');
			onsuccess?.(result);
			hideDialog();
		} catch (e) {
			uploading = false;
			status = '上传异常';
			onerror?.(e);
		}
	}

	export function showDialog() {
		dialogRef?.show();
	}

	export function hideDialog() {
		dialogRef?.hide();
		onclose?.();
	}
</script>

<Dialog bind:this={dialogRef} {title} onClose={() => onclose?.()}>
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		class="sd-upload-dialog-box"
		class:drag-over={dragOver}
		ondragover={handleDragOver}
		ondragleave={handleDragLeave}
		ondrop={handleDrop}>
		<input type="file" bind:this={fileInput} {accept} style="display:none" onchange={handleFileChange} />
		<div class="sd-upload-icon">
			<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
				<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
				<polyline points="17 8 12 3 7 8"></polyline>
				<line x1="12" y1="3" x2="12" y2="15"></line>
			</svg>
		</div>
		<div class="sd-upload-text">
			将文件拖拽到此处，或
			<button type="button" class="sd-upload-link" onclick={triggerFile} disabled={uploading}>
				点击上传
			</button>
		</div>
		{#if fileName}
			<div class="sd-badge">{fileName}</div>
		{/if}
		{#if uploading}
			<div class="sd-progress-track">
				<div class="sd-progress-bar" style:width={`${progress}%`}></div>
			</div>
		{/if}
		{#if status}
			<div class="sd-status-wrap">
				<span class="sd-badge {status === '上传成功' ? 'sd-badge-success' : 'sd-badge-danger'}">{status}</span>
			</div>
		{/if}
	</div>
	{#snippet footer()}
		<button type="button" class="sd-btn sd-btn-light" onclick={hideDialog}>取消</button>
	{/snippet}
</Dialog>

<style>
	.sd-upload-dialog-box {
		width: 100%;
		border: 1.5px dashed var(--sd-border-strong);
		border-radius: var(--sd-radius-md);
		background-color: var(--sd-surface-2);
		padding: 28px 18px;
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
		transition: border-color 0.2s var(--sd-ease), background-color 0.2s var(--sd-ease);
	}
	.sd-upload-dialog-box.drag-over {
		border-color: var(--sd-primary);
		background-color: var(--sd-primary-soft);
	}
	.sd-upload-icon {
		width: 52px;
		height: 52px;
		border-radius: 16px;
		background-color: var(--sd-primary-soft);
		color: var(--sd-primary);
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.sd-upload-text {
		font-size: 0.875rem;
		color: var(--sd-text-secondary);
	}
	.sd-upload-link {
		border: none;
		background: none;
		color: var(--sd-primary);
		font-weight: 600;
		padding: 0;
		cursor: pointer;
	}
	.sd-progress-track {
		height: 5px;
		width: 100%;
		border-radius: 9999px;
		background: var(--sd-surface-hover);
		overflow: hidden;
	}
	.sd-progress-bar {
		height: 100%;
		background: var(--sd-primary);
		border-radius: 9999px;
	}
	.sd-status-wrap {
		margin-top: 4px;
	}
</style>
