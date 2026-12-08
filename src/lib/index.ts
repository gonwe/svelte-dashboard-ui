import './styles/theme.css';

export {
	configureDashboard,
	dashboardConfig,
	getDashboardConfig,
	setDashboardConfig,
	type DashboardConfig,
	type Notifier,
	type PlatformType,
	type ThemeMode
} from './context.svelte.js';
import './styles/theme.css';

export { default as DashboardProvider } from './DashboardProvider.svelte';

export * from './ui/index.js';
export * from './date/index.js';
export * from './file/index.js';
export * from './editors/index.js';
export * from './charts/index.js';
