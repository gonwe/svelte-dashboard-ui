<script lang="ts">
	import { format } from 'date-fns';
	import { getDateRangePresets, type DatePresetKey } from '../internal/date.js';

	interface DateRangeChangeDetail {
		startTime: string;
		endTime: string;
		origin?: {
			start: number;
			end: number;
			label?: string;
		};
	}

	interface Props {
		startTime?: string;
		endTime?: string;
		format?: string;
		singleDatePicker?: boolean;
		timePicker?: boolean;
		onchange?: (detail: DateRangeChangeDetail) => void;
		onsingle?: (startTime: string) => void;
	}

	let {
		startTime = $bindable(new Date().toISOString()),
		endTime = $bindable(new Date().toISOString()),
		format: displayFormat = 'MM-dd',
		singleDatePicker = false,
		timePicker = false,
		onchange,
		onsingle
	}: Props = $props();

	let open = $state(false);
	let containerEl: HTMLElement | undefined = $state();

	function toInputValue(iso: string): string {
		if (!iso) return '';
		const d = new Date(iso);
		if (Number.isNaN(d.getTime())) return '';
		return timePicker ? format(d, "yyyy-MM-dd'T'HH:mm") : format(d, 'yyyy-MM-dd');
	}

	let draftStart = $state(toInputValue(startTime));
	let draftEnd = $state(toInputValue(endTime));

	$effect(() => {
		draftStart = toInputValue(startTime);
		draftEnd = toInputValue(endTime);
	});

	const rangeLabel = $derived.by(() => {
		if (!startTime) return '';
		const s = new Date(startTime);
		const e = endTime ? new Date(endTime) : s;
		if (Number.isNaN(s.getTime())) return '';
		const sText = format(s, displayFormat);
		if (singleDatePicker || Number.isNaN(e.getTime())) return sText;
		return `${sText} - ${format(e, displayFormat)}`;
	});

	function applyRange(startDateStr: string, endDateStr: string, label?: string) {
		const s = new Date(startDateStr);
		const e = new Date(singleDatePicker ? startDateStr : endDateStr);
		if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return;

		if (!timePicker) {
			s.setHours(0, 0, 0, 0);
			e.setHours(23, 59, 59, 999);
		}

		startTime = s.toISOString();
		endTime = e.toISOString();
		open = false;

		onchange?.({
			startTime,
			endTime,
			origin: {
				start: s.getTime(),
				end: e.getTime(),
				label
			}
		});
		onsingle?.(startTime);
	}

	function applyPreset(key: DatePresetKey) {
		const preset = getDateRangePresets()[key];
		draftStart = preset.startTime;
		draftEnd = preset.endTime;
		applyRange(preset.startTime, preset.endTime, key);
	}

	function handleClickOutside(event: MouseEvent) {
		if (containerEl && !containerEl.contains(event.target as Node)) {
			open = false;
		}
	}

	$effect(() => {
		if (!open) return;
		window.addEventListener('click', handleClickOutside, true);
		return () => window.removeEventListener('click', handleClickOutside, true);
	});
</script>

<div class="sd-date-wrap" bind:this={containerEl}>
	<button
		type="button"
		class="sd-date-trigger"
		class:open
		onclick={() => (open = !open)}>
		<span class:placeholder={!rangeLabel}>{rangeLabel || '请选择日期范围'}</span>
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
			<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
			<line x1="16" y1="2" x2="16" y2="6"></line>
			<line x1="8" y1="2" x2="8" y2="6"></line>
			<line x1="3" y1="10" x2="21" y2="10"></line>
		</svg>
	</button>

	{#if open}
		<div class="sd-date-popover">
			{#if !singleDatePicker}
				<div class="sd-presets">
					{#each ['上周', '前30天', '本月', '上月'] as key}
						<button
							type="button"
							class="sd-preset-chip"
							onclick={() => applyPreset(key as DatePresetKey)}>
							{key}
						</button>
					{/each}
				</div>
			{/if}

			<div class="sd-date-fields">
				<div class="sd-field">
					<label class="sd-field-label" for="dp-start">开始日期</label>
					<input
						id="dp-start"
						type={timePicker ? 'datetime-local' : 'date'}
						class="sd-input"
						bind:value={draftStart} />
				</div>
				{#if !singleDatePicker}
					<div class="sd-field">
						<label class="sd-field-label" for="dp-end">结束日期</label>
						<input
							id="dp-end"
							type={timePicker ? 'datetime-local' : 'date'}
							class="sd-input"
							bind:value={draftEnd} />
					</div>
				{/if}
			</div>

			<div class="sd-date-actions">
				<button type="button" class="sd-btn sd-btn-ghost sd-btn-sm" onclick={() => (open = false)}>取消</button>
				<button
					type="button"
					class="sd-btn sd-btn-primary sd-btn-sm"
					onclick={() => applyRange(draftStart, draftEnd, '自定义')}>
					确定
				</button>
			</div>
		</div>
	{/if}
</div>

<style>
	.sd-date-wrap {
		position: relative;
		display: inline-block;
		width: 100%;
	}
	.sd-date-trigger {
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
		transition: border-color 0.2s var(--sd-ease), background-color 0.2s var(--sd-ease), box-shadow 0.2s var(--sd-ease);
	}
	.sd-date-trigger:hover {
		background-color: var(--sd-surface-hover);
	}
	.sd-date-trigger.open {
		background-color: var(--sd-surface);
		border-color: var(--sd-primary);
		box-shadow: 0 0 0 3px var(--sd-primary-ring);
	}
	.sd-date-trigger svg {
		color: var(--sd-text-muted);
		flex-shrink: 0;
	}
	.placeholder {
		color: var(--sd-text-muted);
	}
	.sd-date-popover {
		position: absolute;
		top: calc(100% + 6px);
		left: 0;
		z-index: 1060;
		min-width: 260px;
		width: min(300px, calc(100vw - 32px));
		max-width: calc(100vw - 32px);
		background: var(--sd-surface);
		border: 1px solid var(--sd-border);
		border-radius: var(--sd-radius-md);
		box-shadow: var(--sd-shadow-lg);
		padding: 14px;
	}
	.sd-presets {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin-bottom: 12px;
	}
	.sd-preset-chip {
		border: 1px solid var(--sd-border);
		background: var(--sd-surface-2);
		color: var(--sd-text-secondary);
		font-family: var(--sd-font);
		font-size: 0.75rem;
		font-weight: 500;
		padding: 4px 10px;
		border-radius: var(--sd-radius-pill);
		cursor: pointer;
		transition: background-color 0.15s var(--sd-ease), color 0.15s var(--sd-ease);
	}
	.sd-preset-chip:hover {
		background: var(--sd-primary-soft);
		color: var(--sd-primary);
		border-color: transparent;
	}
	.sd-date-fields {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.sd-field-label {
		display: block;
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--sd-text-muted);
		margin-bottom: 4px;
	}
	.sd-date-actions {
		display: flex;
		justify-content: flex-end;
		gap: 8px;
		margin-top: 12px;
	}
</style>
