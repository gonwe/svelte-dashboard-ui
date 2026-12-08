# svelte-dashboard-ui

![Svelte 5](https://img.shields.io/badge/Svelte-5%20Runes-FF3E00?style=flat-square&logo=svelte)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)
![Components](https://img.shields.io/badge/Components-47-415FFF?style=flat-square)
![Theme](https://img.shields.io/badge/Theme-Light%20%2F%20Dark-111827?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-00B578?style=flat-square)

一套基于 **Svelte 5 Runes** 构建的现代化、开箱即用的控制台通用 UI 组件库。  
内置完整的 **Light / Dark 双色设计系统** 与内联 SVG 图标，**零 Bootstrap、零 jQuery、零 moment、零外部图标字体依赖**，并提供面向 AI 编程助手的 [`llms.txt`](./llms.txt) 规范文档。

---

## 核心特性

- **Svelte 5 Runes 原生驱动**：全面采用 `$props`、`$bindable`、`$state`、`$derived`、`$effect` 与 `Snippet`。
- **开箱即用**：内置独立样式系统（[theme.css](./src/lib/styles/theme.css)），由 `DashboardProvider` 与主入口自动注入，无需额外引入 CSS 框架。
- **双色主题与响应式**：内置浅色 / 深色主题变量与 `PC / mobile` 自适应平台切换，图表与弹层均支持窄屏自适应。
- **子路径按需导入**：支持 `svelte-dashboard-ui/ui`、`/date`、`/file`、`/editors`、`/charts` 按模块引入。
- **AI 友好**：提供标准 [`llms.txt`](./llms.txt)，可直接投喂给 AI 编码工具生成风格一致的控制台页面。

---

## 安装

### 从 GitHub 私有仓库安装

```bash
npm install github:gonwe/svelte-dashboard-ui
```

### 按需安装 Peer Dependencies

仅需安装你实际使用到的模块依赖（核心 `svelte` 为必需）：

| 模块 | 所需依赖 |
| :--- | :--- |
| **基础 UI (`ui`)** | `svelte`（`Welcome` 额外需要 `chinese-days`） |
| **日期选择 (`date`)** | `date-fns` |
| **文件与预览 (`file`)** | `@fancyapps/ui`（仅 `ImgPreviewer` 需要） |
| **编辑器 (`editors`)** | `monaco-editor`、`js-yaml`、`vditor`、`@tinymce/tinymce-svelte` |
| **图表 (`charts`)** | `@antv/g2plot`、`g2`（仅 `Map` / `MapCity` 需要 `g2`） |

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

### 2. 全局配置 `configureDashboard()`

若在无 Provider 包裹的场景下使用，可在应用入口调用全局配置：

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

所有组件均基于 `--sd-*` CSS 变量，可在 `:root` 或 `.sd-root[data-theme='dark']` 上直接覆盖：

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
| `ButtonGroup` | 分段控制器（Segmented Control） |
| `TabContainer` | 胶囊标签页容器 |
| `Select` | 支持搜索的单选下拉框 |
| `Dropdown` | 通用操作下拉菜单 |
| `Dialog` | 毛玻璃遮罩弹窗，支持 ESC 与外部点击关闭 |
| `ConfirmDialog` | 命令式确认弹窗 |
| `Prompt` | 带校验的文本输入弹窗 |
| `Pagination` | 页码分页器 |
| `PaginationArray` | 客户端数组分页容器 |
| `PageItemsContainer` | 列表项 Snippet 渲染容器 |
| `Rating` | 星级评分展示 |
| `Empty` | 空状态占位（内置 SVG 插画） |
| `Loading` / `LoadingWave` / `Landing` / `ReloadAction` | 加载动画与状态指示器 |
| `Watermark` | Canvas 防泄漏水印（支持全屏与容器局部） |

### 2. 日期选择器（`svelte-dashboard-ui/date`，4 个）

| 组件 | 说明 |
| :--- | :--- |
| `DatePicker` | 桌面端日期/范围选择器（基于 `date-fns`，内置快捷预设） |
| `MobileDatePicker` | 移动端底部抽屉式日期范围选择器 |
| `TimePicker` | 根据 `platform` 自动切换 PC / Mobile 选择器 |
| `WeekPicker` | ISO 年/周选择器（基于 `date-fns`） |

### 3. 文件与预览（`svelte-dashboard-ui/file`，5 个）

| 组件 | 说明 |
| :--- | :--- |
| `FileSelector` | 点击选择文件区域 |
| `ImageSelector` | 单图选择与 DataURL 实时预览 |
| `FileUpload` | 拖拽上传组件，支持自定义 `uploadHandler` |
| `FileUploadDialog` | 弹窗式文件上传器 |
| `ImgPreviewer` | 基于 `@fancyapps/ui` 的灯箱图片预览 |

### 4. 代码与富文本编辑器（`svelte-dashboard-ui/editors`，4 个）

| 组件 | 说明 |
| :--- | :--- |
| `MonacoEditor` | Monaco 编辑器，支持 `edit` / `read` / `compare`（Diff）模式 |
| `ConfigEditor` | YAML 配置工作流（加载、复杂度校验、Diff 对比、备注提交） |
| `MarkdownEditor` | 基于 `vditor` 的 Markdown 编辑器，自动同步主题 |
| `TextEditor` | 基于 `@tinymce/tinymce-svelte` 的富文本编辑器 |

### 5. 数据可视化图表（`svelte-dashboard-ui/charts`，14 个）

| 组件 | 引擎 | 说明 |
| :--- | :--- | :--- |
| `Line` / `Area` / `MiniLine` | G2Plot | 折线图、面积图、迷你折线图（自动响应主题） |
| `Column` / `Bar` / `Node` | G2Plot | 柱状图、条形图、堆叠分布图 |
| `Pie` / `Rose` / `Funnel` | G2Plot | 饼图、玫瑰图、漏斗图 |
| `Gauge` / `Progress` / `WordCloud` | G2Plot | 仪表盘、进度条、词云 |
| `Map` / `MapCity` | G2 | 中国省份分布图、城市散点图（支持 `geoData` / `geoDataUrl`） |

---

## AI 辅助开发（`llms.txt`）

本仓库提供符合 `llms.txt` 标准的完整组件 API 文档：

- 仓库根目录：[llms.txt](./llms.txt)
- 子路径导出：`svelte-dashboard-ui/llms.txt`
- 本地预览服务地址：`http://localhost:5173/llms.txt`

在使用 AI 编程助手构建新页面时，直接将 `llms.txt` 提供给 AI，即可按统一的 Svelte 5 Runes 规范与组件 API 生成代码。

---

## 本地预览与开发脚本

```bash
# 安装依赖
npm install --legacy-peer-deps

# 启动交互式组件展示与文档页 (http://localhost:5173)
npm run dev

# 类型检查
npm run check

# 构建组件库产物至 dist/
npm run build
```

## 目录结构

```text
svelte-dashboard-ui/
├── src/
│   ├── lib/
│   │   ├── styles/theme.css        # 独立设计系统 CSS 变量与基础类
│   │   ├── context.svelte.ts       # 全局/上下文配置
│   │   ├── DashboardProvider.svelte
│   │   ├── ui/                     # 20 个基础与交互组件
│   │   ├── date/                   # 4 个日期选择组件
│   │   ├── file/                   # 5 个文件与预览组件
│   │   ├── editors/                # 4 个编辑器组件
│   │   ├── charts/                 # 14 个图表组件
│   │   └── index.ts
│   └── demo/                       # 交互式组件展示与文档页
├── public/                         # llms.txt 与示例 GeoJSON 数据
├── llms.txt                        # AI 专用组件规范文档
└── package.json
```
