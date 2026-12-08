# svelte-dashboard-ui

Reusable, standalone **Svelte 5 (Runes)** dashboard UI component library with built-in light/dark themes and zero business coupling.

## Quick Start

```bash
npm install svelte-dashboard-ui
```

```svelte
<script lang="ts">
	import { DashboardProvider, Card, ButtonGroup } from 'svelte-dashboard-ui';

	let range = $state('day');
</script>

<DashboardProvider theme="light" platform="PC">
	<Card title="Overview" desc="Real-time">
		<ButtonGroup
			columns={[
				{ title: 'Day', field: 'day' },
				{ title: 'Week', field: 'week' }
			]}
			bind:actived={range}
		/>
	</Card>
</DashboardProvider>
```

## AI-Friendly Documentation (`llms.txt`)

- Full component API reference formatted for LLMs and AI coding assistants: [llms.txt](./llms.txt)
- Served in dev mode at `/llms.txt` and exported as `svelte-dashboard-ui/llms.txt`.

## Scripts

```bash
npm run dev    # Start interactive showcase & docs at http://localhost:5173
npm run check  # Run svelte-check
npm run build  # Build library to dist/
```
