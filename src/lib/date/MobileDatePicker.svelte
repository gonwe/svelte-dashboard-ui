<script lang="ts">
	import { format } from 'date-fns';
	import { formatMD, getDateRangePresets, type DatePresetKey } from '../internal/date.js';

	interface Props {
		startTime?: string;
		endTime?: string;
		style?: string;
		onchange?: (detail: { startTime: string; endTime: string }) => void;
	}

	let {
		startTime = $bindable(new Date().toISOString()),
		endTime = $bindable(new Date().toISOString()),
		style = '',
		onchange
	}: Props = $props();

	let open = $state(false);
	let draftStart = $state(startTime ? format(new Date(startTime), 'yyyy-MM-dd') : '');
	let draftEnd = $state(endTime ? format(new Date(endTime), 'yyyy-MM-dd') : '');

	$effect(() => {
		if (startTime) draftStart = format(new Date(startTime), 'yyyy-MM-dd');
		if (endTime) draftEnd = format(new Date(endTime), 'yyyy-MM-dd');
	});

	const value = $derived(
		startTime && endTime ? `${formatMD(startTime)} - ${formatMD(endTime)}` : ''
	);

	function applyRange(sStr: string, eStr: string) {
		const s = new Date(sStr);
		const e = new Date(eStr);
		if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return;
		s.setHours(0, 0, 0, 0);
		e.setHours(23, 59, 59, 999);
		startTime = s.toISOString();
		endTime = e.toISOString();
		open = false;
		onchange?.({ startTime, endTime });
	}

	function applyPreset(key: DatePresetKey) {
		const time = getDateRangePresets()[key];
		applyRange(time.startTime, time.endTime);
	}
</script>

<button type="button" class="sd-mobile-trigger" {style} onclick={() => (open = true)}>
	<span>{value || '请选择范围'}</span>
	<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
		<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
		<line x1="16" y1="2" x2="16" y2="6"></line>
		<line x1="8" y1="2" x2="8" y2="6"></line>
		<line x1="3" y1="10" x2="21" y2="10"></line>
	</svg>
</button>

{#if open}
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<div class="sd-sheet-backdrop" onclick={(e) => e.target === e.currentTarget && (open = false)}>
		<div class="sd-sheet">
			<div class="sd-sheet-handle"></div>
			<div class="sd-sheet-header">
				<span class="sd-sheet-title">选择日期范围</span>
				<button type="button" class="sd-btn sd-btn-ghost sd-btn-sm" onclick={() => (open = false)}>关闭</button>
			</div>

			<div class="sd-sheet-presets">
				{#each ['上周', '前30天', '本月', '上月'] as key}
					<button
						type="button"
						class="sd-preset-chip"
						onclick={() => applyPreset(key as DatePresetKey)}>
						{key}
					</button>
				{/each}
			</div>

			<div class="sd-sheet-field">
				<label class="sd-field-label" for="mdp-start">开始日期</label>
				<input id="mdp-start" type="date" class="sd-input" bind:value={draftStart} />
			</div>
			<div class="sd-sheet-field">
				<label class="sd-field-label" for="mdp-end">结束日期</label>
				<input id="mdp-end" type="date" class="sd-input" bind:value={draftEnd} />
			</div>

			<button
				type="button"
				class="sd-btn sd-btn-primary sd-btn-pill sd-sheet-confirm"
				onclick={() => applyRange(draftStart, draftEnd)}>
				确认
			</button>
		</div>
	</div>
{/if}

<style>
	.sd-mobile-trigger {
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
	}
	.sd-mobile-trigger svg {
		color: var(--sd-text-muted);
	}
	.sd-sheet-backdrop {
		position: fixed;
		inset: 0;
		background: rgba(15, 23, 42, 0.45);
		backdrop-filter: blur(6px);
		z-index: 1060;
		display: flex;
		align-items: flex-end;
	}
	.sd-sheet {
		width: 100%;
		background: var(--sd-surface);
		color: var(--sd-text);
		border-radius: 24px 24px 0 0;
		padding: 12px 20px 24px 20px;
		box-shadow: var(--sd-shadow-lg);
	}
	.sd-sheet-handle {
		width: 36px;
		height: 4px;
		border-radius: 9999px;
		background: var(--sd-border-strong);
		margin: 0 auto 12px auto;
	}
	.sd-sheet-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 14px;
	}
	.sd-sheet-title {
		font-weight: 600;
		font-size: 1rem;
	}
	.sd-sheet-presets {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-bottom: 14px;
	}
	.sd-preset-chip {
		border: 1px solid var(--sd-border);
		background: var(--sd-surface-2);
		color: var(--sd-text-secondary);
		font-family: var(--sd-font);
		font-size: 0.8125rem;
		padding: 6px 12px;
		border-radius: var(--sd-radius-pill);
		cursor: pointer;
	}
	.sd-sheet-field {
		margin-bottom: 12px;
	}
	.sd-field-label {
		display: block;
		font-size: 0.75rem;
		color: var(--sd-text-muted);
		margin-bottom: 4px;
	}
	.sd-sheet-confirm {
		width: 100%;
		margin-top: 6px;
	}
</style>
