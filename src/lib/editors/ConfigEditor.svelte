<script lang="ts">
	import yaml from 'js-yaml';
	import { onDestroy, onMount } from 'svelte';
	import { getDashboardConfig, type ThemeMode } from '../context.svelte.js';
	import Prompt from '../ui/Prompt.svelte';
	import MonacoEditor, { type MonacoActions } from './MonacoEditor.svelte';

	type ValueType = any;

	interface Props {
		loader: () => Promise<ValueType>;
		poster: (value: ValueType, comment?: string) => Promise<any>;
		theme?: ThemeMode;
		skipCommentPrompt?: boolean;
		maxNodeSize?: number;
		onError?: (title: string, error: unknown) => void;
	}

	let {
		loader,
		poster,
		theme,
		skipCommentPrompt = false,
		maxNodeSize = 1024,
		onError
	}: Props = $props();

	const config = getDashboardConfig();
	const activeTheme = $derived(theme ?? config.theme);

	let editStep = $state<'edit' | 'compare'>('edit');
	let originalText = $state('');
	let actions: MonacoActions | undefined;
	let value = $state<ValueType>(undefined);
	let changed = $state(false);
	let warnings = $state<string[]>([]);
	let showWarning = $state(false);
	let prompt: Prompt | undefined = $state();
	let timer: ReturnType<typeof setInterval> | undefined;

	function reportError(title: string, error: unknown) {
		if (onError) {
			onError(title, error);
		} else if (config.onError) {
			config.onError(title, error);
		} else {
			config.notify.error(`${title}: ${error instanceof Error ? error.message : String(error)}`);
		}
	}

	function detectConfigurationIssues(yamlText: string) {
		try {
			const parsed = yaml.load(yamlText) as Record<string, any> | null;
			warnings = [];
			if (parsed && typeof parsed === 'object') {
				for (const key in parsed) {
					const jsonString = JSON.stringify(parsed[key]);
					if (jsonString && jsonString.length > maxNodeSize) {
						warnings.push(`【<span class="text-danger fw-bold">${key}</span>】`);
					}
				}
			}
			showWarning = warnings.length > 0;
		} catch (error) {
			reportError('解析 YAML 时出错', error);
		}
	}

	onMount(async () => {
		try {
			value = await loader();
			originalText = typeof value === 'string' ? value : yaml.dump(value ?? {});
			detectConfigurationIssues(originalText);
			timer = setInterval(() => {
				changed = Boolean(actions && actions.getValueText() !== originalText);
			}, 300);
		} catch (error) {
			reportError('加载内容时出错', error);
		}
	});

	onDestroy(() => {
		if (timer) clearInterval(timer);
	});

	async function handlePromptSubmit(comment: string) {
		try {
			if (actions) {
				originalText = actions.getValueText();
				actions.setOriginal(originalText);
			}
			editStep = 'edit';
			config.notify.success('修改内容已提交');
			await poster(value, comment);
		} catch (error) {
			reportError('提交出错', error);
		}
	}

	async function handleSubmitClick() {
		try {
			const text = actions?.getValueText() ?? '';
			detectConfigurationIssues(text);
			if (showWarning) {
				config.notify.warning('配置有问题，请检查警告');
			}
			if (value || typeof value === 'string') {
				if (skipCommentPrompt) {
					await handlePromptSubmit('');
				} else {
					prompt?.showPrompt();
				}
			} else {
				throw new Error('内容不能为空');
			}
		} catch (error) {
			reportError('提交出错', error);
		}
	}

	function onInitialize(a: MonacoActions) {
		originalText = a.getOriginal();
		actions = a;
	}
</script>

<Prompt bind:this={prompt} onsubmit={handlePromptSubmit} />

{#if value || typeof value === 'string'}
	<div class="sd-config-editor">
		{#if showWarning}
			<div class="sd-alert sd-alert-warning" style="margin-bottom: 12px;">
				<div style="margin-bottom: 6px;">
					<strong>WARN：下列模块的配置内容过于复杂，建议将其调整为配置资源文件</strong>
				</div>
				{#each warnings as warning}
					<span>{@html warning}</span>
				{/each}
			</div>
		{/if}

		<div class="sd-config-toolbar">
			<div>
				{#if editStep === 'edit' && changed}
					<button
						type="button"
						onclick={() => actions?.clearModify()}
						class="sd-btn sd-btn-light sd-btn-sm">
						重置内容
					</button>
				{:else if editStep === 'compare'}
					<button
						type="button"
						onclick={() => (editStep = 'edit')}
						class="sd-btn sd-btn-light sd-btn-sm">
						返回编辑
					</button>
				{/if}
			</div>

			<div>
				{#if changed}
					{#if editStep === 'edit'}
						<button
							type="button"
							onclick={() => (editStep = 'compare')}
							class="sd-btn sd-btn-primary sd-btn-sm">
							对比更改
						</button>
					{:else}
						<button
							type="button"
							onclick={handleSubmitClick}
							class="sd-btn sd-btn-success sd-btn-sm">
							提交修改
						</button>
					{/if}
				{/if}
			</div>
		</div>
		<div style="min-height: 50vh;">
			<MonacoEditor bind:value theme={activeTheme} mode={editStep} {onInitialize} />
		</div>
	</div>
{/if}

<style>
	.sd-config-toolbar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 12px;
	}
</style>
