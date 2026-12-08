<script lang="ts">
	import {
		addWeeks,
		endOfISOWeek,
		endOfYear,
		format,
		getISOWeek,
		startOfISOWeek,
		startOfYear
	} from 'date-fns';
	import { onDestroy, onMount } from 'svelte';

	export interface WeekSelection {
		weekNumber: number;
		startDate: string;
		endDate: string;
	}

	interface WeekItem {
		weekNumber: number;
		startDate: Date;
		endDate: Date;
	}

	interface Props {
		returnFormat?: string;
		ondone?: (week: WeekSelection) => void;
	}

	let { returnFormat = 'yyyy-MM-dd', ondone }: Props = $props();

	let showPicker = $state(false);
	let selectedYear = $state(new Date().getFullYear());
	let selectedWeek = $state(getISOWeek(new Date()));
	let containerEl: HTMLElement | undefined = $state();

	function getWeeksOfYear(year: number): WeekItem[] {
		const weeks: WeekItem[] = [];
		const yearStart = startOfYear(new Date(year, 0, 1));
		const yearEnd = endOfYear(new Date(year, 0, 1));
		let currentWeek = startOfISOWeek(yearStart);
		let weekNumber = 1;

		while (currentWeek <= yearEnd) {
			const weekStart = currentWeek;
			const weekEnd = endOfISOWeek(currentWeek);
			weeks.push({ weekNumber, startDate: weekStart, endDate: weekEnd });
			currentWeek = addWeeks(currentWeek, 1);
			weekNumber++;
		}
		return weeks;
	}

	const weeksOfYear = $derived(getWeeksOfYear(selectedYear));
	const currentWeekObj = $derived(
		weeksOfYear.find((w) => w.weekNumber === selectedWeek) ?? weeksOfYear[0]
	);
	const timeRange = $derived(
		currentWeekObj
			? `${format(currentWeekObj.startDate, 'MM-dd')} - ${format(currentWeekObj.endDate, 'MM-dd')}`
			: ''
	);

	export const show = () => {
		showPicker = true;
	};

	function handleYearChange() {
		selectedWeek = 1;
	}

	function handleWeekChange() {
		const obj = weeksOfYear.find((w) => w.weekNumber === selectedWeek);
		if (!obj) return;
		showPicker = false;
		ondone?.({
			weekNumber: selectedWeek,
			startDate: format(obj.startDate, returnFormat),
			endDate: format(obj.endDate, returnFormat)
		});
	}

	function handleClickOutside(event: MouseEvent) {
		if (containerEl && !containerEl.contains(event.target as Node)) {
			showPicker = false;
		}
	}

	onMount(() => {
		window.addEventListener('click', handleClickOutside);
	});

	onDestroy(() => {
		window.removeEventListener('click', handleClickOutside);
	});
</script>

<div class="sd-week-wrap" bind:this={containerEl}>
	<button
		type="button"
		class="sd-week-trigger"
		class:open={showPicker}
		onclick={() => (showPicker = !showPicker)}>
		<span>{timeRange || '选择年份和周数'}</span>
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
			<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
			<line x1="16" y1="2" x2="16" y2="6"></line>
			<line x1="8" y1="2" x2="8" y2="6"></line>
			<line x1="3" y1="10" x2="21" y2="10"></line>
		</svg>
	</button>
	{#if showPicker}
		<div class="sd-week-overlay">
			<div class="sd-week-row">
				<select
					class="sd-input sd-year-select"
					bind:value={selectedYear}
					onchange={handleYearChange}>
					{#each Array.from({ length: new Date().getFullYear() - 2000 + 1 }, (_, i) => new Date().getFullYear() - i) as year}
						<option value={year}>{year}</option>
					{/each}
				</select>

				<select class="sd-input" bind:value={selectedWeek} onchange={handleWeekChange}>
					{#each weeksOfYear as week}
						<option value={week.weekNumber}>
							第 {week.weekNumber >= 10 ? week.weekNumber : '0' + week.weekNumber} 周 ({format(week.startDate, 'MM-dd')} ~ {format(week.endDate, 'MM-dd')})
						</option>
					{/each}
				</select>
			</div>
		</div>
	{/if}
</div>

<style>
	.sd-week-wrap {
		position: relative;
		display: inline-block;
		width: 100%;
		max-width: 240px;
	}
	.sd-week-trigger {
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
	.sd-week-trigger.open {
		border-color: var(--sd-primary);
		box-shadow: 0 0 0 3px var(--sd-primary-ring);
	}
	.sd-week-trigger svg {
		color: var(--sd-text-muted);
	}
	.sd-week-overlay {
		position: absolute;
		top: calc(100% + 6px);
		left: 0;
		min-width: 260px;
		width: min(300px, calc(100vw - 32px));
		max-width: calc(100vw - 32px);
		background-color: var(--sd-surface);
		border: 1px solid var(--sd-border);
		border-radius: var(--sd-radius-md);
		padding: 10px;
		box-shadow: var(--sd-shadow-lg);
		z-index: 99;
	}
	.sd-week-row {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	.sd-year-select {
		width: 90px;
		flex-shrink: 0;
	}
</style>
