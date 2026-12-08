<script lang="ts">
	export interface ButtonGroupItem {
		title: string;
		field: string;
	}

	interface Props {
		columns?: ButtonGroupItem[];
		onlyIcon?: boolean;
		actived?: string;
		onchange?: (field: string) => void;
	}

	let {
		columns = [],
		onlyIcon = false,
		actived = $bindable(columns[0]?.field ?? ''),
		onchange
	}: Props = $props();

	function setActived(field: string) {
		if (actived !== field) {
			actived = field;
			onchange?.(field);
		}
	}
</script>

<div class="sd-segmented" role="group">
	{#each columns as item, i}
		<button
			data-index={i}
			onclick={() => setActived(item.field)}
			type="button"
			class="sd-seg-item"
			class:active={actived === item.field}>
			{#if onlyIcon}
				<i class={item.title}></i>
			{:else}
				{item.title}
			{/if}
		</button>
	{/each}
</div>

<style>
	.sd-segmented {
		display: inline-flex;
		align-items: center;
		padding: 4px;
		background-color: var(--sd-surface-2);
		border: 1px solid var(--sd-border);
		border-radius: var(--sd-radius-pill);
		gap: 2px;
		max-width: 100%;
		overflow-x: auto;
		scrollbar-width: none;
	}
	.sd-segmented::-webkit-scrollbar {
		display: none;
	}
	.sd-seg-item {
		border: none;
		background: transparent;
		color: var(--sd-text-secondary);
		font-family: var(--sd-font);
		font-size: 0.8125rem;
		font-weight: 500;
		padding: 6px 14px;
		border-radius: var(--sd-radius-pill);
		cursor: pointer;
		white-space: nowrap;
		flex-shrink: 0;
		transition:
			background-color 0.2s var(--sd-ease),
			color 0.2s var(--sd-ease),
			box-shadow 0.2s var(--sd-ease);
	}
	.sd-seg-item:hover:not(.active) {
		color: var(--sd-text);
	}
	.sd-seg-item.active {
		background-color: var(--sd-surface);
		color: var(--sd-primary);
		font-weight: 600;
		box-shadow: var(--sd-shadow-sm);
	}
</style>
