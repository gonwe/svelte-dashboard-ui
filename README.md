# svelte-dashboard-ui

**English** | [简体中文](./README.zh-CN.md)

![Svelte 5](https://img.shields.io/badge/Svelte-5%20Runes-FF3E00?style=flat-square&logo=svelte)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)
![Components](https://img.shields.io/badge/Components-47-415FFF?style=flat-square)
![Theme](https://img.shields.io/badge/Theme-Light%20%2F%20Dark-111827?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-00B578?style=flat-square)

A modern, out-of-the-box **Svelte 5 (Runes)** dashboard UI component library.  
Built with a standalone **Light / Dark design system** and inline SVG icons—**zero Bootstrap, zero jQuery, zero moment, and zero external icon-font dependencies**—plus an AI-ready [`llms.txt`](./llms.txt) specification.

---

## Key Features

- **Native Svelte 5 Runes**: Built with `$props`, `$bindable`, `$state`, `$derived`, `$effect`, and `Snippet`.
- **Out-of-the-Box Styling**: Standalone design tokens ([theme.css](./src/lib/styles/theme.css)) auto-injected by `DashboardProvider` and the root entry.
- **Light / Dark & Responsive**: Built-in theme variables and `PC / mobile` adaptive behavior across charts, date pickers, and modals.
- **Subpath Exports**: Tree-shakeable imports via `svelte-dashboard-ui/ui`, `/date`, `/file`, `/editors`, and `/charts`.
- **AI-Friendly (`llms.txt`)**: Includes [`llms.txt`](./llms.txt) so AI coding assistants can compose consistent dashboard pages using exact component APIs.

---

## Installation

```bash
npm install svelte-dashboard-ui
# or install directly from Git
npm install github:<owner>/svelte-dashboard-ui
```

### Peer Dependencies (Install Only What You Use)

`svelte` is required. Other peer dependencies are optional per category:

| Category | Peer Dependencies |
| :--- | :--- |
| **UI (`ui`)** | `svelte` (`Welcome` also uses `chinese-days`) |
| **Date (`date`)** | `date-fns` |
| **File (`file`)** | `@fancyapps/ui` (`ImgPreviewer` only) |
| **Editors (`editors`)** | `monaco-editor`, `js-yaml`, `vditor`, `@tinymce/tinymce-svelte` |
| **Charts (`charts`)** | `@antv/g2plot`, `g2` (`Map` / `MapCity` only) |

---

## Quick Start

### 1. Using `<DashboardProvider>` (Recommended)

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

### 2. Global Configuration (`configureDashboard`)

When using components without a provider wrapper, configure defaults at app startup:

```ts
import { configureDashboard } from 'svelte-dashboard-ui';

configureDashboard({
	theme: 'light',
	platform: 'PC',
	notify: {
		success: (msg) => console.log(msg),
		warning: (msg) => console.warn(msg),
		error: (msg) => console.error(msg)
	}
});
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

### 1. Base & Interactive UI (`svelte-dashboard-ui/ui`, 20)

| Component | Description |
| :--- | :--- |
| `Welcome` | Greeting hero card with date & holiday detection |
| `Card` | Floating squircle card with collapsible body and `header` / `extend` snippets |
| `Accordion` | Collapsible panel with optional `localStorage` state persistence |
| `ButtonGroup` | Pill segmented control |
| `TabContainer` | Pill tab strip |
| `Select` | Searchable single-select dropdown |
| `Dropdown` | Action dropdown menu |
| `Dialog` | Modal dialog with frosted backdrop and ESC/outside-click close |
| `ConfirmDialog` | Imperative confirmation dialog |
| `Prompt` | Textarea input dialog with validation |
| `Pagination` | Page number navigator |
| `PaginationArray` | Client-side array paginator |
| `PageItemsContainer` | Snippet-based list renderer |
| `Rating` | Star rating display |
| `Empty` | Empty state placeholder with inline SVG illustration |
| `Loading` / `LoadingWave` / `Landing` / `ReloadAction` | Spinners and wave/pulse loading indicators |
| `Watermark` | Canvas watermark overlay (fullscreen or container-scoped) |

### 2. Date Pickers (`svelte-dashboard-ui/date`, 4)

| Component | Description |
| :--- | :--- |
| `DatePicker` | Desktop date/range picker (`date-fns`) with quick presets |
| `MobileDatePicker` | Mobile bottom-sheet date range picker |
| `TimePicker` | Adaptive wrapper switching between `DatePicker` and `MobileDatePicker` |
| `WeekPicker` | ISO year/week selector (`date-fns`) |

### 3. File & Media (`svelte-dashboard-ui/file`, 5)

| Component | Description |
| :--- | :--- |
| `FileSelector` | Click-to-select file dropzone |
| `ImageSelector` | Single image selector with DataURL preview |
| `FileUpload` | Drag-and-drop uploader with custom `uploadHandler` |
| `FileUploadDialog` | Modal file uploader |
| `ImgPreviewer` | Lightbox gallery powered by `@fancyapps/ui` |

### 4. Code & Rich-Text Editors (`svelte-dashboard-ui/editors`, 4)

| Component | Description |
| :--- | :--- |
| `MonacoEditor` | Monaco code & diff editor (`edit` / `read` / `compare`) |
| `ConfigEditor` | YAML config workflow (load, validate, diff, comment & submit) |
| `MarkdownEditor` | `vditor` Markdown editor with theme sync |
| `TextEditor` | `@tinymce/tinymce-svelte` rich-text editor |

### 5. Data Visualization (`svelte-dashboard-ui/charts`, 14)

| Component | Engine | Description |
| :--- | :--- | :--- |
| `Line` / `Area` / `MiniLine` | G2Plot | Line, area, and mini-line charts with automatic theme adaptation |
| `Column` / `Bar` / `Node` | G2Plot | Column, bar, and stacked distribution charts |
| `Pie` / `Rose` / `Funnel` | G2Plot | Pie, rose, and funnel charts |
| `Gauge` / `Progress` / `WordCloud` | G2Plot | Gauge, progress bar, and word cloud |
| `Map` / `MapCity` | G2 | Regional choropleth and city scatter maps (`geoData` / `geoDataUrl`) |

---

## AI-Friendly Documentation (`llms.txt`)

- Root file: [`llms.txt`](./llms.txt)
- Subpath export: `svelte-dashboard-ui/llms.txt`
- Dev server URL: `http://localhost:5173/llms.txt`

Feed `llms.txt` to your AI coding assistant to generate consistent Svelte 5 Runes pages using exact component props and patterns.

---

## Development Scripts

```bash
npm install --legacy-peer-deps
npm run dev    # Start interactive showcase & docs at http://localhost:5173
npm run check  # Run svelte-check
npm run build  # Build library bundle to dist/
```

## Project Structure

```text
svelte-dashboard-ui/
├── src/
│   ├── lib/
│   │   ├── styles/theme.css
│   │   ├── context.svelte.ts
│   │   ├── DashboardProvider.svelte
│   │   ├── ui/
│   │   ├── date/
│   │   ├── file/
│   │   ├── editors/
│   │   ├── charts/
│   │   └── index.ts
│   └── demo/
├── public/
├── llms.txt
└── package.json
```
