<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		accept?: string;
		uploadUrl?: string | ((formData: { base: string; files: Blob[] }) => Promise<any> | any);
		params?: Record<string, any>;
		uploadHandler?: ((file: File, params: Record<string, any>) => Promise<any> | any) | null;
		onsuccess?: (result: any) => void;
		onerror?: (error: any) => void;
		children?: Snippet;
	}

	let {
		accept = '',
		uploadUrl = '',
		params = {},
		uploadHandler = null,
		onsuccess,
		onerror,
		children
	}: Props = $props();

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
			if (uploadHandler) {
				const onProgress = (p: number) => {
					progress = p;
				};
				const result = await uploadHandler(file, { ...params, onProgress });
				progress = 100;
				uploading = false;
				status = '上传成功';
				onsuccess?.(result);
				return;
			}

			if (typeof uploadUrl === 'function') {
				const formData = { base: params.base || '', files: [file] };
				const result = await uploadUrl(formData);
				progress = 100;
				uploading = false;
				status = '上传成功';
				onsuccess?.(result);
				return;
			}

			const formData = new FormData();
			formData.append('file', file);
			for (const key in params) {
				formData.append(key, params[key]);
			}
			const xhr = new XMLHttpRequest();
			xhr.open('POST', uploadUrl, true);
			xhr.upload.onprogress = (e) => {
				if (e.lengthComputable) {
					progress = Math.round((e.loaded / e.total) * 100);
				}
			};
			xhr.onload = () => {
				uploading = false;
				if (xhr.status >= 200 && xhr.status < 300) {
					status = '上传成功';
					onsuccess?.(xhr.response);
				} else {
					status = '上传失败';
					onerror?.(xhr.response);
				}
			};
			xhr.onerror = () => {
				uploading = false;
				status = '上传失败';
				onerror?.(xhr.response);
			};
			xhr.send(formData);
		} catch (e) {
			uploading = false;
			status = '上传失败';
			onerror?.(e);
		}
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="sd-upload-box"
	class:drag-over={dragOver}
	ondragover={handleDragOver}
	ondragleave={handleDragLeave}
	ondrop={handleDrop}>
	<input type="file" bind:this={fileInput} {accept} style="display:none" onchange={handleFileChange} />
	{#if children}
		{@render children()}
	{:else}
		<div class="sd-upload-inner">
			<div class="sd-upload-icon">
				<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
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
		</div>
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

<style>
	.sd-upload-box {
		width: 100%;
		border: 1.5px dashed var(--sd-border-strong);
		border-radius: var(--sd-radius-md);
		background-color: var(--sd-surface-2);
		padding: 24px 16px;
		text-align: center;
		transition: border-color 0.2s var(--sd-ease), background-color 0.2s var(--sd-ease);
	}
	.sd-upload-box.drag-over {
		border-color: var(--sd-primary);
		background-color: var(--sd-primary-soft);
	}
	.sd-upload-inner {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
	}
	.sd-upload-icon {
		width: 48px;
		height: 48px;
		border-radius: 14px;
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
		margin-top: 12px;
	}
	.sd-progress-bar {
		height: 100%;
		background: var(--sd-primary);
		border-radius: 9999px;
		transition: width 0.2s var(--sd-ease);
	}
	.sd-status-wrap {
		margin-top: 10px;
	}
</style>
