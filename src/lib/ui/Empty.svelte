<script lang="ts">
	interface Props {
		imageSrc?: string;
		title?: string;
		message?: string;
	}

	let { imageSrc = '', title = '暂无数据', message = '' }: Props = $props();
</script>

<div class="sd-empty">
	{#if imageSrc}
		<img src={imageSrc} alt="Empty State" class="sd-empty-image" />
	{:else}
		<div class="sd-empty-illustration">
			<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
				<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
				<polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
				<line x1="12" y1="22.08" x2="12" y2="12"></line>
			</svg>
		</div>
	{/if}
	{#if title}
		<h3 class="sd-empty-title">{title}</h3>
	{/if}
	{#if message}
		<p class="sd-empty-msg">{message}</p>
	{/if}
</div>

<style>
	.sd-empty {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		padding: 28px 16px;
		text-align: center;
	}
	.sd-empty-illustration {
		width: 72px;
		height: 72px;
		border-radius: 20px;
		background-color: var(--sd-surface-2);
		color: var(--sd-text-muted);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 12px;
	}
	.sd-empty-image {
		width: 56px;
		height: 56px;
		margin-bottom: 12px;
	}
	.sd-empty-title {
		margin: 0;
		font-size: 0.9375rem;
		font-weight: 600;
		color: var(--sd-text-secondary);
	}
	.sd-empty-msg {
		margin: 4px 0 0 0;
		font-size: 0.8125rem;
		color: var(--sd-text-muted);
	}
</style>
