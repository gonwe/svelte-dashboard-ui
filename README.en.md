<div align="center">

# svelte-dashboard-ui

**A modern, out-of-the-box Svelte 5 (Runes) dashboard UI library — 47 components, Light / Dark design system, and AI-ready `llms.txt`.**

[![Svelte 5](https://img.shields.io/badge/Svelte-5%20Runes-FF3E00?style=flat-square&logo=svelte&logoColor=white)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](tsconfig.json)
[![Components](https://img.shields.io/badge/Components-47-415FFF?style=flat-square)](#component-catalog-47-components)
[![Theme](https://img.shields.io/badge/Theme-Light%20%2F%20Dark-111827?style=flat-square)](#theming--css-variables)
[![License: MIT](https://img.shields.io/badge/License-MIT-00B578?style=flat-square)](package.json)

[简体中文](README.md) | English

</div>

---

## Key Features

- **Native Svelte 5 Runes**: Built with `$props`, `$bindable`, `$state`, `$derived`, `$effect`, and `Snippet`.
- **Out-of-the-Box Design System**: Standalone CSS tokens ([`theme.css`](src/lib/styles/theme.css)) and inline SVG icons — **zero jQuery, zero moment, zero external icon-font dependencies**.
- **Light / Dark & Responsive**: Automatic theme tokens and `PC / mobile` adaptive behavior across charts, date pickers, and modals.
- **Subpath Exports**: Import only what you need via `svelte-dashboard-ui/ui`, `/date`, `/file`, `/editors`, and `/charts`.
- **AI-Friendly (`llms.txt`)**: Ships [`llms.txt`](llms.txt) so AI coding assistants can compose consistent Svelte 5 pages using exact props and patterns.

---

## Installation

```bash
npm install github:gonwe/svelte-dashboard-ui
```

### Optional Peer Dependencies

`svelte` is required; install additional peers only for the modules you import:

| Category | Peer Dependencies |
| :--- | :--- |
| **UI (`ui`)** | `svelte` (`Welcome` also uses `chinese-days`) |
| **Date (`date`)** | `date-fns` |
| **File (`file`)** | `@fancyapps/ui` (`ImgPreviewer` only) |
| **Editors (`editors`)** | `monaco-editor`, `js-yaml`, `vditor`, `@tinymce/tinymce-svelte` |
| **Charts (`charts`)** | `@antv/g2plot`, `g2` (`Map` / `MapCity` only) |

---

## Quick Start

```svelte
<script lang="ts">
	import { DashboardProvider, Card, ButtonGroup, Line } from 'svelte-dashboard-ui';

	let theme = $state<'light' | 'dark'>('light');
	let range = $state('day');

	const chartData = [
		{ time: '2026-12-01 00:00', value: 120, category: 'Visits' },
		{ time: '2026-12-02 00:00', value: 185, category: 'Visits' },
		{ time: '2026-12-03 00:00', value: 240, category: 'Visits' }
	];
</script>

<DashboardProvider {theme} platform="PC">
	<Card title="Overview" desc="Real-time">
		<ButtonGroup
			columns={[
				{ title: 'Day', field: 'day' },
				{ title: 'Week', field: 'week' },
				{ title: 'Month', field: 'month' }
			]}
			bind:actived={range}
		/>
		<Line data={chartData} showFirstArea />
	</Card>
</DashboardProvider>
```

---

## Theming & CSS Variables

Override `--sd-*` tokens on `:root` or `.sd-root[data-theme='dark']`:

```css
:root {
	--sd-primary: #415fff;
	--sd-primary-hover: #2d4bff;
	--sd-bg: #f5f7fa;
	--sd-surface: #ffffff;
	--sd-text: #111827;
	--sd-radius-lg: 20px;
}
```

---

## Component Catalog (47 Components)

- **`ui` (20)**: `Welcome`, `Card`, `Accordion`, `ButtonGroup`, `TabContainer`, `Select`, `Dropdown`, `Dialog`, `ConfirmDialog`, `Prompt`, `Pagination`, `PaginationArray`, `PageItemsContainer`, `Rating`, `Empty`, `Watermark`, `Loading`, `LoadingWave`, `Landing`, `ReloadAction`
- **`date` (4)**: `DatePicker`, `MobileDatePicker`, `TimePicker`, `WeekPicker`
- **`file` (5)**: `FileSelector`, `ImageSelector`, `FileUpload`, `FileUploadDialog`, `ImgPreviewer`
- **`editors` (4)**: `MonacoEditor`, `ConfigEditor`, `MarkdownEditor`, `TextEditor`
- **`charts` (14)**: `Line`, `Area`, `MiniLine`, `Column`, `Bar`, `Node`, `Pie`, `Rose`, `Funnel`, `Gauge`, `Progress`, `WordCloud`, `Map`, `MapCity`

---

## Development

```bash
npm install --legacy-peer-deps
npm run dev    # Interactive showcase & docs at http://localhost:5173
npm run check  # TypeScript & Svelte checks
npm run build  # Build library bundle to dist/
```

---

## License

MIT (see [`package.json`](package.json)) · Maintainer: [gonwe](https://github.com/gonwe) · [Project standards](https://github.com/gonwe/gonwe/blob/main/PROJECT_STANDARDS.md)
