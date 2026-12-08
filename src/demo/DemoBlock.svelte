<script lang="ts">
	import type { Snippet } from 'svelte';

	export interface ApiRow {
		prop: string;
		type: string;
		default?: string;
		desc: string;
	}

	interface Props {
		title: string;
		desc?: string;
		code: string;
		api?: ApiRow[];
		defaultShowCode?: boolean;
		children?: Snippet;
	}

	let {
		title,
		desc = '',
		code,
		api = [],
		defaultShowCode = false,
		children
	}: Props = $props();

	let showCode = $state(defaultShowCode);
	let showApi = $state(false);
	let copied = $state(false);

	async function copyCode() {
		try {
			await navigator.clipboard.writeText(code.trim());
			copied = true;
			setTimeout(() => (copied = false), 1800);
		} catch {
			// ignore clipboard errors
		}
	}
</script>

<section class="sd-demo-block">
	<header class="sd-demo-header">
		<div class="sd-demo-title-wrap">
			<h3 class="sd-demo-title">{title}</h3>
			{#if desc}
				<span class="sd-demo-desc">{desc}</span>
			{/if}
		</div>

		<div class="sd-demo-actions">
			<button
				type="button"
				class="sd-btn sd-btn-sm sd-btn-pill {showCode ? 'sd-btn-primary' : 'sd-btn-light'}"
				onclick={() => (showCode = !showCode)}>
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<polyline points="16 18 22 12 16 6"></polyline>
					<polyline points="8 6 2 12 8 18"></polyline>
				</svg>
				代码
			</button>

			{#if api.length > 0}
				<button
					type="button"
					class="sd-btn sd-btn-sm sd-btn-pill {showApi ? 'sd-btn-primary' : 'sd-btn-light'}"
					onclick={() => (showApi = !showApi)}>
					API
				</button>
			{/if}

			<button type="button" class="sd-btn sd-btn-sm sd-btn-pill sd-btn-light" onclick={copyCode}>
				{#if copied}
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
						<polyline points="20 6 9 17 4 12"></polyline>
					</svg>
					已复制
				{:else}
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
						<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
					</svg>
					复制
				{/if}
			</button>
		</div>
	</header>

	<div class="sd-demo-preview">
		{@render children?.()}
	</div>

	{#if showCode}
		<div class="sd-demo-code">
			<pre><code>{code.trim()}</code></pre>
		</div>
	{/if}

	{#if showApi && api.length > 0}
		<div class="sd-demo-api">
			<table class="sd-api-table">
				<thead>
					<tr>
						<th>参数 / 方法</th>
						<th>类型</th>
						<th>默认值</th>
						<th>说明</th>
					</tr>
				</thead>
				<tbody>
					{#each api as row}
						<tr>
							<td><code>{row.prop}</code></td>
							<td><code class="sd-type">{row.type}</code></td>
							<td><code>{row.default ?? '-'}</code></td>
							<td>{row.desc}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
</section>

<style>
	.sd-demo-block {
		background-color: var(--sd-surface);
		border: 1px solid var(--sd-border);
		border-radius: var(--sd-radius-lg);
		box-shadow: var(--sd-shadow-sm);
		overflow: hidden;
		min-width: 0;
		max-width: 100%;
	}
	.sd-demo-header {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 10px;
		padding: 14px 20px;
		border-bottom: 1px solid var(--sd-border);
	}
	.sd-demo-title-wrap {
		display: flex;
		align-items: baseline;
		gap: 10px;
	}
	.sd-demo-title {
		margin: 0;
		font-size: 0.95rem;
		font-weight: 600;
		color: var(--sd-text);
	}
	.sd-demo-desc {
		font-size: 0.8rem;
		color: var(--sd-text-muted);
	}
	.sd-demo-actions {
		display: flex;
		align-items: center;
		gap: 6px;
	}
	.sd-demo-preview {
		padding: 20px;
		min-width: 0;
	}
	@media (max-width: 640px) {
		.sd-demo-header {
			padding: 12px 14px;
		}
		.sd-demo-preview {
			padding: 14px;
		}
		.sd-demo-code {
			padding: 12px 14px;
		}
		.sd-demo-code pre {
			font-size: 0.75rem;
		}
	}
	.sd-demo-code {
		background-color: #0f172a;
		color: #e2e8f0;
		border-top: 1px solid var(--sd-border);
		padding: 16px 20px;
		overflow-x: auto;
	}
	.sd-demo-code pre {
		margin: 0;
		font-family: 'JetBrains Mono', Menlo, Monaco, Consolas, monospace;
		font-size: 0.8125rem;
		line-height: 1.6;
	}
	.sd-demo-api {
		border-top: 1px solid var(--sd-border);
		overflow-x: auto;
		padding: 12px 20px;
		background-color: var(--sd-surface-2);
	}
	.sd-api-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.8125rem;
		text-align: left;
	}
	.sd-api-table th {
		color: var(--sd-text-muted);
		font-weight: 600;
		padding: 8px 10px;
		border-bottom: 1px solid var(--sd-border);
	}
	.sd-api-table td {
		padding: 8px 10px;
		border-bottom: 1px solid var(--sd-border);
		color: var(--sd-text-secondary);
	}
	.sd-api-table tr:last-child td {
		border-bottom: none;
	}
	.sd-api-table code {
		font-family: 'JetBrains Mono', Menlo, Monaco, Consolas, monospace;
		font-size: 0.78rem;
		color: var(--sd-primary);
	}
	.sd-api-table code.sd-type {
		color: var(--sd-text);
	}
</style>
