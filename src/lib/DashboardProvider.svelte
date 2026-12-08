<script lang="ts">
	import './styles/theme.css';
	import type { Snippet } from 'svelte';
	import {
		dashboardConfig,
		setDashboardConfig,
		type DashboardConfig,
		type Notifier,
		type PlatformType,
		type ThemeMode
	} from './context.svelte.js';

	interface Props {
		theme?: ThemeMode;
		platform?: PlatformType;
		notify?: Notifier;
		onError?: (title: string, error: unknown) => void;
		children?: Snippet;
	}

	let {
		theme = dashboardConfig.theme,
		platform = dashboardConfig.platform,
		notify = dashboardConfig.notify,
		onError = dashboardConfig.onError,
		children
	}: Props = $props();

	const contextConfig = $state<DashboardConfig>({
		theme,
		platform,
		notify,
		onError
	});

	$effect(() => {
		contextConfig.theme = theme;
		contextConfig.platform = platform;
		contextConfig.notify = notify;
		contextConfig.onError = onError;
	});

	setDashboardConfig(contextConfig);
</script>

<div class="sd-root" data-theme={theme}>
	{@render children?.()}
</div>
