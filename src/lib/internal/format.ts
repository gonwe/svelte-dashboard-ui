export function formatNumber(value: string | number): string {
	if (value === 0 || value === '0') return '0';
	if (value === '' || value === null || value === undefined) return '';
	const num = Number(value);
	if (Number.isNaN(num)) return '';
	return num.toLocaleString('en-US');
}
