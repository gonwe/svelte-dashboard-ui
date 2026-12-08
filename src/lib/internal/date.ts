import { endOfMonth, format, isToday as dateFnsIsToday, startOfMonth, subDays, subMonths } from 'date-fns';

export function formatDate(date: string | number | Date = new Date(), mask: string = 'yyyy-MM-dd'): string {
	return format(new Date(date), mask);
}

export function formatMD(date: string | number | Date): string {
	return formatDate(date, 'MM-dd');
}

export function formatYMD(date: string | number | Date): string {
	return formatDate(date, 'yyyy-MM-dd');
}

export function isToday(date: string | number | Date): boolean {
	return dateFnsIsToday(new Date(date));
}

export function formatDateDuration(seconds: number | string): string {
	let numSeconds: number;
	if (typeof seconds === 'string') {
		numSeconds = parseFloat(seconds);
		if (Number.isNaN(numSeconds)) return '00:00';
	} else {
		numSeconds = seconds;
	}
	if (numSeconds < 0) return '00:00';
	const hours = Math.floor(numSeconds / 3600);
	const minutes = Math.floor((numSeconds % 3600) / 60);
	const secs = Math.floor(numSeconds % 60);
	const pad = (num: number) => num.toString().padStart(2, '0');
	return hours > 0 ? `${pad(hours)}:${pad(minutes)}:${pad(secs)}` : `${pad(minutes)}:${pad(secs)}`;
}

export type DatePresetKey = '上周' | '前30天' | '本月' | '上月';

export function getDateRangePresets(): Record<DatePresetKey, { startTime: string; endTime: string }> {
	const now = new Date();
	const prevMonth = subMonths(now, 1);
	return {
		上周: { startTime: formatYMD(subDays(now, 6)), endTime: formatYMD(now) },
		前30天: { startTime: formatYMD(subDays(now, 29)), endTime: formatYMD(now) },
		本月: { startTime: formatYMD(startOfMonth(now)), endTime: formatYMD(endOfMonth(now)) },
		上月: { startTime: formatYMD(startOfMonth(prevMonth)), endTime: formatYMD(endOfMonth(prevMonth)) }
	};
}
