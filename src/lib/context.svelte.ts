import { getContext, setContext } from 'svelte';

export type ThemeMode = 'light' | 'dark';
export type PlatformType = 'PC' | 'mobile';

export interface Notifier {
	success: (message: string) => void;
	warning: (message: string) => void;
	error: (message: string) => void;
	info?: (message: string) => void;
}

export interface DashboardConfig {
	theme: ThemeMode;
	platform: PlatformType;
	notify: Notifier;
	onError?: (title: string, error: unknown) => void;
}

function detectPlatform(): PlatformType {
	if (typeof window !== 'undefined' && window.innerWidth < 768) return 'mobile';
	if (typeof navigator === 'undefined') return 'PC';
	return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ? 'mobile' : 'PC';
}

const defaultNotifier: Notifier = {
	success: (msg) => console.log('[success]', msg),
	warning: (msg) => console.warn('[warning]', msg),
	error: (msg) => console.error('[error]', msg),
	info: (msg) => console.info('[info]', msg)
};

export const dashboardConfig = $state<DashboardConfig>({
	theme: 'light',
	platform: detectPlatform(),
	notify: defaultNotifier
});

export function configureDashboard(partial: Partial<DashboardConfig>): void {
	if (partial.theme !== undefined) dashboardConfig.theme = partial.theme;
	if (partial.platform !== undefined) dashboardConfig.platform = partial.platform;
	if (partial.notify !== undefined) dashboardConfig.notify = partial.notify;
	if (partial.onError !== undefined) dashboardConfig.onError = partial.onError;
}

const DASHBOARD_CONTEXT_KEY = Symbol('dashboard-config');

export function setDashboardConfig(config: DashboardConfig): DashboardConfig {
	return setContext(DASHBOARD_CONTEXT_KEY, config);
}

export function getDashboardConfig(): DashboardConfig {
	return getContext<DashboardConfig | undefined>(DASHBOARD_CONTEXT_KEY) ?? dashboardConfig;
}
