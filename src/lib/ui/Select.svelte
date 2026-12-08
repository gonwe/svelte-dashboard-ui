<script lang="ts" generics="T extends Record<string, any> = Record<string, any>">
	import { onDestroy, onMount } from 'svelte';

	interface Props {
		items?: T[];
		value?: any;
		placeholder?: string;
		labelField?: string;
		valueField?: string;
		searchable?: boolean;
		disabled?: boolean;
		class?: string;
		onchange?: (value: any) => void;
	}

	let {
		items = [],
		value = $bindable(undefined),
		placeholder = '请选择',
		labelField = 'name',
		valueField = 'id',
		searchable = false,
		disabled = false,
		class: className = '',
		onchange
	}: Props = $props();

	let isOpen = $state(false);
	let searchTerm = $state('');
	let selectElement: HTMLElement;
	let inputElement: HTMLInputElement | undefined = $state();

	const filteredItems = $derived(
		items.filter((item) => {
			const label = item[labelField]?.toString().toLowerCase() || '';
			return label.includes(searchTerm.toLowerCase());
		})
	);

	const selectedLabel = $derived(
		items.find((item) => item[valueField] === value)?.[labelField] ?? placeholder
	);

	function toggleDropdown() {
		if (disabled) return;
		isOpen = !isOpen;
		if (isOpen && searchable && inputElement) {
			setTimeout(() => inputElement?.focus(), 0);
		}
	}

	function selectItem(item: T) {
		value = item[valueField];
		searchTerm = '';
		isOpen = false;
		onchange?.(value);
	}

	function handleClickOutside(event: MouseEvent) {
		if (selectElement && !selectElement.contains(event.target as Node)) {
			isOpen = false;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			isOpen = false;
		} else if (event.key === 'Enter' && !isOpen) {
			toggleDropdown();
		}
	}

	onMount(() => {
		document.addEventListener('click', handleClickOutside, true);
	});

	onDestroy(() => {
		document.removeEventListener('click', handleClickOutside, true);
	});
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="sd-select {className}" bind:this={selectElement} onkeydown={handleKeydown}>
	<button
		class="sd-select-trigger"
		class:open={isOpen}
		type="button"
		onclick={toggleDropdown}
		{disabled}
		aria-haspopup="listbox"
		aria-expanded={isOpen}>
		<span class:is-placeholder={value === undefined}>{selectedLabel || placeholder}</span>
		<svg
			class="sd-select-chevron"
			class:rotated={isOpen}
			width="16"
			height="16"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round">
			<polyline points="6 9 12 15 18 9"></polyline>
		</svg>
	</button>

	{#if isOpen}
		<div class="sd-select-menu" role="listbox">
			{#if searchable}
				<div class="sd-select-search">
					<svg
						class="sd-search-icon"
						width="14"
						height="14"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round">
						<circle cx="11" cy="11" r="8"></circle>
						<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
					</svg>
					<input
						type="text"
						class="sd-select-search-input"
						placeholder="搜索..."
						bind:value={searchTerm}
						bind:this={inputElement}
						onclick={(e) => e.stopPropagation()} />
				</div>
			{/if}
			<div class="sd-select-options">
				{#if filteredItems.length > 0}
					{#each filteredItems as item (item[valueField])}
						{@const isSelected = value === item[valueField]}
						<button
							class="sd-select-option"
							class:selected={isSelected}
							type="button"
							onclick={() => selectItem(item)}
							role="option"
							aria-selected={isSelected}>
							<span>{item[labelField]}</span>
							{#if isSelected}
								<svg
									width="15"
									height="15"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2.5"
									stroke-linecap="round"
									stroke-linejoin="round">
									<polyline points="20 6 9 17 4 12"></polyline>
								</svg>
							{/if}
						</button>
					{/each}
				{:else}
					<div class="sd-select-empty">无匹配选项</div>
				{/if}
			</div>
		</div>
	{/if}
</div>

<style>
	.sd-select {
		position: relative;
		width: 100%;
	}
	.sd-select-trigger {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		padding: 9px 14px;
		background-color: var(--sd-surface-2);
		border: 1px solid var(--sd-border);
		border-radius: var(--sd-radius-sm);
		color: var(--sd-text);
		font-family: var(--sd-font);
		font-size: 0.875rem;
		cursor: pointer;
		text-align: left;
		transition:
			border-color 0.2s var(--sd-ease),
			background-color 0.2s var(--sd-ease),
			box-shadow 0.2s var(--sd-ease);
	}
	.sd-select-trigger:hover:not(:disabled) {
		background-color: var(--sd-surface-hover);
	}
	.sd-select-trigger.open {
		background-color: var(--sd-surface);
		border-color: var(--sd-primary);
		box-shadow: 0 0 0 3px var(--sd-primary-ring);
	}
	.is-placeholder {
		color: var(--sd-text-muted);
	}
	.sd-select-chevron {
		color: var(--sd-text-muted);
		flex-shrink: 0;
		transition: transform 0.2s var(--sd-ease);
	}
	.sd-select-chevron.rotated {
		transform: rotate(180deg);
	}
	.sd-select-menu {
		position: absolute;
		top: calc(100% + 6px);
		left: 0;
		width: 100%;
		background-color: var(--sd-surface);
		border: 1px solid var(--sd-border);
		border-radius: var(--sd-radius-md);
		box-shadow: var(--sd-shadow-lg);
		padding: 6px;
		z-index: 1050;
	}
	.sd-select-search {
		position: relative;
		margin-bottom: 6px;
	}
	.sd-search-icon {
		position: absolute;
		left: 10px;
		top: 50%;
		transform: translateY(-50%);
		color: var(--sd-text-muted);
		pointer-events: none;
	}
	.sd-select-search-input {
		width: 100%;
		padding: 7px 10px 7px 30px;
		font-size: 0.8125rem;
		color: var(--sd-text);
		background-color: var(--sd-surface-2);
		border: 1px solid var(--sd-border);
		border-radius: 8px;
		outline: none;
	}
	.sd-select-search-input:focus {
		border-color: var(--sd-primary);
	}
	.sd-select-options {
		max-height: 220px;
		overflow-y: auto;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.sd-select-option {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 8px 12px;
		border: none;
		background: transparent;
		color: var(--sd-text);
		font-family: var(--sd-font);
		font-size: 0.875rem;
		border-radius: 8px;
		cursor: pointer;
		text-align: left;
		transition: background-color 0.15s var(--sd-ease), color 0.15s var(--sd-ease);
	}
	.sd-select-option:hover {
		background-color: var(--sd-surface-2);
	}
	.sd-select-option.selected {
		background-color: var(--sd-primary-soft);
		color: var(--sd-primary);
		font-weight: 500;
	}
	.sd-select-empty {
		padding: 12px;
		text-align: center;
		font-size: 0.8125rem;
		color: var(--sd-text-muted);
	}
</style>
