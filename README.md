<div align="center">

# svelte-dashboard-ui

**基于 Svelte 5 Runes 的现代化控制台通用 UI 组件库（47 个组件 · 明暗双主题 · 内置 `llms.txt`）**

[![Svelte 5](https://img.shields.io/badge/Svelte-5%20Runes-FF3E00?style=flat-square&logo=svelte&logoColor=white)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](tsconfig.json)
[![Components](https://img.shields.io/badge/Components-47-415FFF?style=flat-square)](#完整组件清单47-个)
[![Theme](https://img.shields.io/badge/Theme-Light%20%2F%20Dark-111827?style=flat-square)](#主题与-css-变量定制)
[![License: MIT](https://img.shields.io/badge/License-MIT-00B578?style=flat-square)](package.json)

简体中文 | [English](README.en.md)

</div>

---

## 核心特性

- **Svelte 5 Runes 原生驱动**：全面基于 `$props`、`$bindable`、`$state`、`$derived`、`$effect` 与 `Snippet` 构建。
- **开箱即用、零重型外部依赖**：内置独立 Light / Dark 设计令牌（[`theme.css`](src/lib/styles/theme.css)）与内联 SVG 图标——**零 Bootstrap 运行时、零 jQuery、零 moment、零外部图标字体**。
- **响应式与多端适配**：内置 `PC / mobile` 平台自适应，图表、日期选择器与弹层均针对窄屏优化。
- **子路径按需导入**：提供 `svelte-dashboard-ui/ui`、`/date`、`/file`、`/editors`、`/charts` 模块化导出，避免打包无关依赖。
- **AI 编程原生友好**：提供完整 [`llms.txt`](llms.txt) 规范文档，可直接投喂给 AI 编码助手生成风格一致的管理台页面。

---

## 安装

```bash
npm install github:gonwe/svelte-dashboard-ui
```

### 按需安装 Peer Dependencies

仅需安装实际使用模块对应的依赖（`svelte` 为核心必需）：

| 模块 | 所需依赖 |
| :--- | :--- |
| **基础 UI (`ui`)** | `svelte`（`Welcome` 额外依赖 `chinese-days`） |
| **日期选择 (`date`)** | `date-fns` |
| **文件与预览 (`file`)** | `@fancyapps/ui`（仅 `ImgPreviewer` 需要） |
| **代码与富文本编辑器 (`editors`)** | `monaco-editor`、`js-yaml`、`vditor`、`@tinymce/tinymce-svelte` |
| **数据图表 (`charts`)** | `@antv/g2plot`、`g2`（仅 `Map` / `MapCity` 需要 `g2`） |

---

## 快速开始

### 1. 使用 `<DashboardProvider>`（推荐）

```svelte
<script lang="ts">
	import { DashboardProvider, Card, ButtonGroup, Line } from 'svelte-dashboard-ui';

	let theme = $state<'light' | 'dark'>('light');
	let range = $state('day');

	const chartData = [
		{ time: '2026-12-01 00:00', value: 120, category: '访问量' },
		{ time: '2026-12-02 00:00', value: 185, category: '访问量' },
		{ time: '2026-12-03 00:00', value: 240, category: '访问量' }
	];
</script>

<DashboardProvider {theme} platform="PC">
	<Card title="数据概览" desc="实时趋势">
		<ButtonGroup
			columns={[
				{ title: '日视图', field: 'day' },
				{ title: '周视图', field: 'week' },
				{ title: '月视图', field: 'month' }
			]}
			bind:actived={range}
		/>
		<Line data={chartData} showFirstArea />
	</Card>
</DashboardProvider>
```

### 2. 无 Provider 场景全局配置 `configureDashboard()`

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

## 主题与 CSS 变量定制

所有组件均基于 `--sd-*` CSS 变量，可在 `:root` 或 `.sd-root[data-theme='dark']` 上自由覆盖：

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

## 完整组件清单（47 个）

### 1. 基础与交互 UI（`svelte-dashboard-ui/ui`，20 个）

| 组件 | 说明 |
| :--- | :--- |
| `Welcome` | 问候与日期/节假日横幅卡片 |
| `Card` | 浮动圆角卡片，支持折叠与 `header` / `extend` Snippet |
| `Accordion` | 手风琴折叠面板，支持本地状态记忆 |
| `ButtonGroup` / `TabContainer` | 分段控制器与胶囊标签页容器 |
| `Select` / `Dropdown` | 支持搜索的单选下拉框与通用操作菜单 |
| `Dialog` / `ConfirmDialog` / `Prompt` | 毛玻璃弹窗、命令式确认框与带校验输入框 |
| `Pagination` / `PaginationArray` / `PageItemsContainer` | 页码分页、客户端数组分页与列表渲染容器 |
| `Rating` / `Empty` / `Watermark` | 星级评分、内联 SVG 空状态与 Canvas 防泄漏水印 |
| `Loading` / `LoadingWave` / `Landing` / `ReloadAction` | 多种加载动画与重试操作组件 |

### 2. 日期选择器（`svelte-dashboard-ui/date`，4 个）

| 组件 | 说明 |
| :--- | :--- |
| `DatePicker` / `MobileDatePicker` | 桌面端日期范围选择器与移动端底部抽屉选择器（基于 `date-fns`） |
| `TimePicker` | 按 `platform` 自动切换桌面/移动端选择器 |
| `WeekPicker` | ISO 年/周选择器 |

### 3. 文件与媒体（`svelte-dashboard-ui/file`，5 个）

| 组件 | 说明 |
| :--- | :--- |
| `FileSelector` / `ImageSelector` | 点击选文件区域与单图 DataURL 实时预览 |
| `FileUpload` / `FileUploadDialog` | 拖拽上传与弹窗式上传器（支持自定义 `uploadHandler`） |
| `ImgPreviewer` | 基于 `@fancyapps/ui` 的灯箱图片预览 |

### 4. 代码与富文本编辑器（`svelte-dashboard-ui/editors`，4 个）

| 组件 | 说明 |
| :--- | :--- |
| `MonacoEditor` | Monaco 编辑器，支持 `edit` / `read` / `compare`（Diff）模式 |
| `ConfigEditor` | YAML 配置工作流（加载、校验、Diff 对比、备注提交） |
| `MarkdownEditor` | 基于 `vditor` 的 Markdown 编辑器，自动同步明暗主题 |
| `TextEditor` | 基于 `@tinymce/tinymce-svelte` 的富文本编辑器 |

### 5. 数据可视化图表（`svelte-dashboard-ui/charts`，14 个）

| 组件 | 引擎 | 说明 |
| :--- | :--- | :--- |
| `Line` / `Area` / `MiniLine` | G2Plot | 折线图、面积图、迷你折线图（自动响应主题） |
| `Column` / `Bar` / `Node` | G2Plot | 柱状图、条形图、堆叠分布图 |
| `Pie` / `Rose` / `Funnel` | G2Plot | 饼图、玫瑰图、漏斗图 |
| `Gauge` / `Progress` / `WordCloud` | G2Plot | 仪表盘、进度条、词云 |
| `Map` / `MapCity` | G2 | 区域分布图与城市散点图（支持 `geoData` / `geoDataUrl`） |

---

## AI 辅助开发（`llms.txt`）

- 仓库根目录：[`llms.txt`](llms.txt)
- 子路径导出：`svelte-dashboard-ui/llms.txt`
- 本地预览地址：`http://localhost:5173/llms.txt`

---

## 本地预览与目录结构

```bash
npm install --legacy-peer-deps
npm run dev    # 启动交互式组件展示与文档页 (http://localhost:5173)
npm run check  # 运行 svelte-check 类型检查
npm run build  # 构建组件库产物至 dist/
```

```text
svelte-dashboard-ui/
├── src/
│   ├── lib/
│   │   ├── styles/theme.css
│   │   ├── context.svelte.ts
│   │   ├── DashboardProvider.svelte
│   │   ├── ui/  date/  file/  editors/  charts/
│   │   └── index.ts
│   └── demo/
├── public/
├── llms.txt
└── package.json
```

---

## 许可证

MIT（见 [`package.json`](package.json)） · 维护者：[gonwe](https://github.com/gonwe) · [项目规范](https://github.com/gonwe/gonwe/blob/main/PROJECT_STANDARDS.md)
