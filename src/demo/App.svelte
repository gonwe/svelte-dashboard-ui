<script lang="ts">
	import {
		Accordion,
		Area,
		Bar,
		ButtonGroup,
		Card,
		Column,
		ConfigEditor,
		ConfirmDialog,
		DashboardProvider,
		DatePicker,
		Dialog,
		Dropdown,
		Empty,
		FileSelector,
		FileUpload,
		FileUploadDialog,
		Funnel,
		Gauge,
		ImageSelector,
		ImgPreviewer,
		Landing,
		Line,
		Loading,
		LoadingWave,
		Map,
		MapCity,
		MarkdownEditor,
		MiniLine,
		MobileDatePicker,
		MonacoEditor,
		Node,
		Pagination,
		PaginationArray,
		Pie,
		Progress,
		Prompt,
		Rating,
		ReloadAction,
		Rose,
		Select,
		TabContainer,
		TextEditor,
		TimePicker,
		Watermark,
		WeekPicker,
		Welcome,
		WordCloud,
		type Notifier,
		type PlatformType,
		type ThemeMode
	} from '$lib/index.js';
	import DemoBlock from './DemoBlock.svelte';

	let theme = $state<ThemeMode>('light');
	let platform = $state<PlatformType>(
		typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'PC'
	);
	let toast = $state<{ type: string; msg: string } | null>(null);

	$effect(() => {
		const onResize = () => {
			platform = window.innerWidth < 768 ? 'mobile' : 'PC';
		};
		window.addEventListener('resize', onResize);
		return () => window.removeEventListener('resize', onResize);
	});

	function showToast(type: string, msg: string) {
		toast = { type, msg };
		setTimeout(() => {
			if (toast?.msg === msg) toast = null;
		}, 3000);
	}

	const notify: Notifier = {
		success: (msg) => showToast('success', msg),
		warning: (msg) => showToast('warning', msg),
		error: (msg) => showToast('danger', msg),
		info: (msg) => showToast('primary', msg)
	};

	async function copyLlmsTxt() {
		try {
			const res = await fetch('/llms.txt');
			const text = await res.text();
			await navigator.clipboard.writeText(text);
			notify.success('已复制 llms.txt 到剪贴板');
		} catch {
			notify.error('复制 llms.txt 失败');
		}
	}

	const navSections = [
		{ id: 'overview', label: '快速开始' },
		{ id: 'ui', label: '基础与导航' },
		{ id: 'feedback', label: '弹窗与反馈' },
		{ id: 'date', label: '日期选择' },
		{ id: 'file', label: '文件与预览' },
		{ id: 'charts', label: '数据可视化' },
		{ id: 'editors', label: '代码编辑器' }
	] as const;

	let activeSection = $state<(typeof navSections)[number]['id']>('overview');

	// UI state
	let btnActive = $state('day');
	let tabPages = [
		{ title: '概览', field: 'a' },
		{ title: '分析', field: 'b' },
		{ title: '设置', field: 'c' }
	];
	let currentTab = $state(tabPages[0]);
	let selectValue = $state('opt2');
	let page = $state(2);
	let rating = $state(4.5);
	let dialogRef: Dialog | undefined = $state();
	let confirmRef: ConfirmDialog | undefined = $state();
	let promptRef: Prompt | undefined = $state();
	let uploadDialogRef: FileUploadDialog | undefined = $state();

	const selectItems = [
		{ id: 'opt1', name: '选项一：实时概览' },
		{ id: 'opt2', name: '选项二：趋势分析' },
		{ id: 'opt3', name: '选项三：性能监控' }
	];
	const demoArray = Array.from({ length: 18 }, (_, i) => `项目 #${i + 1}`);

	// Date state
	let startTime = $state(new Date(Date.now() - 6 * 86400_000).toISOString());
	let endTime = $state(new Date().toISOString());
	let weekResult = $state('');

	// File state
	let selectedFilesText = $state('未选择文件');
	let previewSvg1 =
		'data:image/svg+xml;utf8,' +
		encodeURIComponent(
			'<svg xmlns="http://www.w3.org/2000/svg" width="240" height="140"><rect width="100%" height="100%" fill="#415FFF"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#fff" font-size="16" font-family="sans-serif">Preview 01</text></svg>'
		);
	let previewSvg2 =
		'data:image/svg+xml;utf8,' +
		encodeURIComponent(
			'<svg xmlns="http://www.w3.org/2000/svg" width="240" height="140"><rect width="100%" height="100%" fill="#00C2A8"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#fff" font-size="16" font-family="sans-serif">Preview 02</text></svg>'
		);

	async function mockUpload(file: File) {
		await new Promise((r) => setTimeout(r, 400));
		return { name: file.name, size: file.size };
	}

	// Chart mock data
	const timeSeries = [
		{ time: '2026-12-01 00:00', value: 120, category: '访问量' },
		{ time: '2026-12-02 00:00', value: 185, category: '访问量' },
		{ time: '2026-12-03 00:00', value: 150, category: '访问量' },
		{ time: '2026-12-04 00:00', value: 240, category: '访问量' },
		{ time: '2026-12-05 00:00', value: 210, category: '访问量' },
		{ time: '2026-12-01 00:00', value: 60, category: '活跃数' },
		{ time: '2026-12-02 00:00', value: 92, category: '活跃数' },
		{ time: '2026-12-03 00:00', value: 84, category: '活跃数' },
		{ time: '2026-12-04 00:00', value: 130, category: '活跃数' },
		{ time: '2026-12-05 00:00', value: 118, category: '活跃数' }
	];

	const categoryData = [
		{ type: '分类 A', value: 38 },
		{ type: '分类 B', value: 52 },
		{ type: '分类 C', value: 61 },
		{ type: '分类 D', value: 45 }
	];

	const barData = [
		{ router: '/api/users', request: 420 },
		{ router: '/api/orders', request: 310 },
		{ router: '/api/metrics', request: 580 }
	];

	const funnelData = [
		{ stage: '100', number: 1000, value: 1000 },
		{ stage: '60', number: 600, value: 600 },
		{ stage: '30', number: 300, value: 300 }
	];

	const nodeData = [
		{ type: '资源', name: 'CPU', value: 45, mask: '45%' },
		{ type: '资源', name: '内存', value: 35, mask: '35%' },
		{ type: '资源', name: '空闲', value: 20, mask: '20%' }
	];

	const wordCloudData = [
		{ name: 'Svelte 5', value: 95 },
		{ name: 'TypeScript', value: 85 },
		{ name: 'Runes', value: 75 },
		{ name: 'G2Plot', value: 65 },
		{ name: 'Origin Design', value: 60 },
		{ name: 'Vite', value: 70 }
	];

	let monacoMode = $state<'edit' | 'compare' | 'read'>('edit');
	let monacoValue = $state<string>('server:\n  port: 8080\n  mode: production\n');
	let markdownValue = $state<string>('# Svelte Dashboard UI\n\n支持 **Markdown** 实时编辑与主题切换。');
	let richTextValue = $state<string>('<p>支持 <strong>TinyMCE</strong> 富文本编辑。</p>');

	const mapProvinceData = [
		{ province: '北京', value: 120 },
		{ province: '上海', value: 98 },
		{ province: '广东', value: 165 },
		{ province: '浙江', value: 112 },
		{ province: '四川', value: 86 }
	];

	const mapCityData = [
		{ city: '北京市', value: 120 },
		{ city: '上海市', value: 98 },
		{ city: '广州市', value: 84 },
		{ city: '深圳市', value: 92 },
		{ city: '成都市', value: 76 },
		{ city: '杭州市', value: 80 }
	];

	async function loadDemoConfig() {
		return 'app:\n  name: demo-dashboard\n  theme: light\n  maxRetries: 3\n';
	}

	async function saveDemoConfig(_val: any, comment?: string) {
		notify.info?.(`已提交配置 (${comment || '无备注'})`);
	}

	// Code snippets
	const quickStartCode = `
<script lang="ts">
  import { DashboardProvider, Card, ButtonGroup, configureDashboard } from 'svelte-dashboard-ui';

  // 可选：全局配置默认主题、平台与通知实现
  configureDashboard({ theme: 'light', platform: 'PC' });

  let range = $state('day');
<\/script>

<DashboardProvider theme="light" platform="PC">
  <Card title="数据概览" desc="实时">
    <ButtonGroup
      columns={[
        { title: '日视图', field: 'day' },
        { title: '周视图', field: 'week' },
        { title: '月视图', field: 'month' }
      ]}
      bind:actived={range}
    />
  </Card>
</DashboardProvider>`;

	const uiCardCode = `
<Card title="Card & ButtonGroup" desc="分段控制">
  <ButtonGroup
    columns={[
      { title: '按天', field: 'day' },
      { title: '按周', field: 'week' },
      { title: '按月', field: 'month' }
    ]}
    bind:actived={btnActive}
  />
</Card>`;

	const uiSelectCode = `
<Select
  items={[{ id: 'opt1', name: '选项一' }, { id: 'opt2', name: '选项二' }]}
  bind:value={selectValue}
  searchable
/>

<Dropdown buttonText="操作菜单">
  <li><button type="button" onclick={() => {}}>操作 A</button></li>
</Dropdown>`;

	const uiPaginationCode = `
<TabContainer pages={tabPages} bind:current={currentTab} />
<Pagination pageCount={12} bind:current={page} />
<PaginationArray items={demoArray} itemsPerPage={6}>
  {#snippet children(list)}
    {#each list as item}<span class="sd-badge">{item}</span>{/each}
  {/snippet}
</PaginationArray>`;

	const dialogCode = `
<Dialog bind:this={dialogRef} title="通用弹窗">
  <p>弹窗内容</p>
</Dialog>
<ConfirmDialog bind:this={confirmRef} />
<Prompt bind:this={promptRef} onsubmit={(text) => console.log(text)} />

<button onclick={() => dialogRef?.show()}>打开 Dialog</button>`;

	const dateCode = `
<DatePicker bind:startTime bind:endTime />
<TimePicker bind:startTime bind:endTime />
<MobileDatePicker bind:startTime bind:endTime />
<WeekPicker ondone={(w) => console.log(w)} />`;

	const fileCode = `
<FileSelector onFileSelected={(files) => console.log(files)} />
<ImageSelector />
<FileUpload uploadHandler={mockUpload} onsuccess={(r) => console.log(r)} />
<FileUploadDialog bind:this={uploadDialogRef} uploadHandler={mockUpload} />
<ImgPreviewer imgs={[img1, img2]} style="height: 110px;" />`;

	const chartsCode = `
<Line data={timeSeries} showFirstArea />
<Area data={timeSeries} xField="time" seriesField="category" />
<Column data={categoryData} />
<Pie data={categoryData} onelementclick={(d) => console.log(d)} />
<Gauge percent={72} />
<Map data={mapProvinceData} geoDataUrl="/static/data/china.json" />
<MapCity data={mapCityData} geoDataUrl="/static/data/world.geo.json" cityDataUrl="/static/data/china-pm.json" />`;

	const editorsCode = `
<MonacoEditor bind:value={monacoValue} mode="edit" language="yaml" />
<ConfigEditor loader={loadDemoConfig} poster={saveDemoConfig} />
<MarkdownEditor bind:value={markdownValue} minHeight={360} />
<TextEditor bind:value={richTextValue} height={240} />`;
</script>

<DashboardProvider {theme} {platform} {notify}>
	<div class="demo-shell">
		<header class="demo-header">
			<div class="demo-brand">
				<div class="demo-logo">S</div>
				<div>
					<div class="demo-brand-title">
						Svelte Dashboard UI
						<span class="sd-badge sd-badge-primary">v0.1.0</span>
					</div>
					<div class="demo-brand-sub">开箱即用 · 现代极简组件库</div>
				</div>
			</div>

			<div class="demo-controls">
				<a href="/llms.txt" target="_blank" class="sd-btn sd-btn-sm sd-btn-pill sd-btn-light">
					llms.txt
				</a>
				<button type="button" class="sd-btn sd-btn-sm sd-btn-pill sd-btn-light" onclick={copyLlmsTxt}>
					复制 AI 文档
				</button>
				<ButtonGroup
					columns={[
						{ title: '浅色', field: 'light' },
						{ title: '深色', field: 'dark' }
					]}
					bind:actived={theme} />
				<ButtonGroup
					columns={[
						{ title: 'PC', field: 'PC' },
						{ title: 'Mobile', field: 'mobile' }
					]}
					bind:actived={platform} />
			</div>
		</header>

		{#if toast}
			<div class="demo-toast">
				<span class="sd-badge sd-badge-{toast.type}">{toast.msg}</span>
			</div>
		{/if}

		<div class="demo-layout">
			<aside class="demo-sidebar">
				<div class="demo-nav-label">组件目录</div>
				{#each navSections as sec}
					<button
						type="button"
						class="demo-nav-item"
						class:active={activeSection === sec.id}
						onclick={() => (activeSection = sec.id)}>
						{sec.label}
					</button>
				{/each}
			</aside>

			<main class="demo-main">
				{#if activeSection === 'overview'}
					<section class="demo-hero">
						<span class="sd-badge sd-badge-primary">Svelte 5 Runes</span>
						<h1>纯净、流畅、开箱即用的控制台组件库</h1>
						<p>零业务耦合、零外部 CSS 框架依赖，内置完整 Light / Dark 双色主题、代码文档与 AI 友好的 <code>llms.txt</code>。</p>
						<div class="demo-stats">
							<div class="demo-stat"><strong>47</strong><span>通用组件</span></div>
							<div class="demo-stat"><strong>5</strong><span>核心分类</span></div>
							<div class="demo-stat"><strong>llms.txt</strong><span>AI 规范文档</span></div>
						</div>
					</section>

					<DemoBlock
						title="快速开始 (Quick Start)"
						desc="安装、全局配置与最小示例"
						code={quickStartCode}
						defaultShowCode={true}
						api={[
							{ prop: 'theme', type: "'light' | 'dark'", default: "'light'", desc: '全局主题模式' },
							{ prop: 'platform', type: "'PC' | 'mobile'", default: '自动检测', desc: '自适应设备模式' },
							{ prop: 'notify', type: 'Notifier', default: 'console', desc: '消息通知适配器' },
							{ prop: 'onError', type: '(title, err) => void', default: '-', desc: '全局错误处理回调' }
						]}>
						<div class="demo-row">
							<ButtonGroup
								columns={[
									{ title: '日视图', field: 'day' },
									{ title: '周视图', field: 'week' },
									{ title: '月视图', field: 'month' }
								]}
								bind:actived={btnActive} />
							<span class="sd-badge">当前视图：{btnActive}</span>
						</div>
					</DemoBlock>
				{:else if activeSection === 'ui'}
					<div class="demo-stack">
						<Welcome name="开发者" />

						<DemoBlock
							title="Card & ButtonGroup"
							desc="卡片与分段控制器"
							code={uiCardCode}
							api={[
								{ prop: 'title', type: 'string', default: "''", desc: '卡片标题' },
								{ prop: 'expandable', type: 'boolean', default: 'true', desc: '是否允许折叠' },
								{ prop: 'columns', type: 'ButtonGroupItem[]', default: '[]', desc: '分段选项列表' },
								{ prop: 'actived', type: 'string ($bindable)', default: "''", desc: '当前选中项 field' }
							]}>
							<Card title="Card 卡片" desc="可折叠">
								<ButtonGroup
									columns={[
										{ title: '按天', field: 'day' },
										{ title: '按周', field: 'week' },
										{ title: '按月', field: 'month' }
									]}
									bind:actived={btnActive} />
							</Card>
						</DemoBlock>

						<DemoBlock
							title="Select & Dropdown"
							desc="可搜索下拉框与操作菜单"
							code={uiSelectCode}
							api={[
								{ prop: 'items', type: 'T[]', default: '[]', desc: '数据源数组' },
								{ prop: 'value', type: 'any ($bindable)', default: 'undefined', desc: '选中值' },
								{ prop: 'searchable', type: 'boolean', default: 'false', desc: '是否启用搜索框' }
							]}>
							<div class="demo-grid-2">
								<Select items={selectItems} bind:value={selectValue} searchable />
								<div>
									<Dropdown buttonText="操作菜单">
										<li><button type="button" onclick={() => notify.info?.('点击了操作 A')}>操作 A</button></li>
										<li><button type="button" onclick={() => notify.info?.('点击了操作 B')}>操作 B</button></li>
									</Dropdown>
								</div>
							</div>
						</DemoBlock>

						<DemoBlock
							title="TabContainer, Pagination & Accordion"
							desc="标签页、分页与手风琴"
							code={uiPaginationCode}
							api={[
								{ prop: 'pageCount', type: 'number', default: '20', desc: '总页数' },
								{ prop: 'current', type: 'number ($bindable)', default: '1', desc: '当前页码' },
								{ prop: 'itemsPerPage', type: 'number', default: '10', desc: '每页条数' }
							]}>
							<TabContainer pages={tabPages} bind:current={currentTab} />
							<div style="margin-top: 16px;">
								<Pagination pageCount={12} bind:current={page} />
							</div>
							<div style="margin-top: 16px;">
								<PaginationArray items={demoArray} itemsPerPage={6}>
									{#snippet children(list)}
										<div class="demo-row">
											{#each list as item}
												<span class="sd-badge">{item}</span>
											{/each}
										</div>
									{/snippet}
								</PaginationArray>
							</div>
							<div style="margin-top: 16px;">
								<Accordion title="Accordion 手风琴" persistState={false}>
									<Rating bind:rating />
								</Accordion>
							</div>
						</DemoBlock>
					</div>
				{:else if activeSection === 'feedback'}
					<div class="demo-stack">
						<DemoBlock
							title="Dialog, ConfirmDialog & Prompt"
							desc="弹窗与交互确认"
							code={dialogCode}
							api={[
								{ prop: 'show()', type: 'method', default: '-', desc: '打开 Dialog / ConfirmDialog' },
								{ prop: 'showPrompt()', type: 'method', default: '-', desc: '打开 Prompt 输入框' },
								{ prop: 'onsubmit', type: '(text: string) => void', default: '-', desc: 'Prompt 提交回调' }
							]}>
							<div class="demo-row">
								<button type="button" class="sd-btn sd-btn-primary" onclick={() => dialogRef?.show()}>Dialog</button>
								<button
									type="button"
									class="sd-btn sd-btn-warning"
									onclick={() =>
										confirmRef?.show('确认操作', '确定要执行此演示操作吗？', [
											{ title: '取消', style: 'light' },
											{
												title: '确定',
												style: 'primary',
												onclick: () => {
													notify.success('已确认');
													confirmRef?.hide();
												}
											}
										])}>
									ConfirmDialog
								</button>
								<button type="button" class="sd-btn sd-btn-light" onclick={() => promptRef?.showPrompt()}>Prompt</button>
							</div>
						</DemoBlock>

						<Card title="加载、空状态与水印">
							<div class="demo-row" style="gap: 24px; margin-bottom: 12px;">
								<Loading />
								<LoadingWave />
								<ReloadAction />
							</div>
							<Empty title="暂无记录" message="当前列表为空" />
							<div class="demo-watermark-box" style="margin-top: 12px;">
								<Watermark text="SVELTE DASHBOARD UI" />
								<span>局部防泄漏水印区域</span>
							</div>
							<div style="margin-top: 12px;">
								<Landing height="80px" />
							</div>
						</Card>
					</div>
				{:else if activeSection === 'date'}
					<DemoBlock
						title="日期与时间选择器"
						desc="基于 date-fns，无 jQuery/moment 依赖"
						code={dateCode}
						api={[
							{ prop: 'startTime', type: 'string ($bindable)', default: 'now', desc: 'ISO 开始时间' },
							{ prop: 'endTime', type: 'string ($bindable)', default: 'now', desc: 'ISO 结束时间' },
							{ prop: 'onchange', type: '(detail) => void', default: '-', desc: '选择变更回调' },
							{ prop: 'ondone', type: '(week) => void', default: '-', desc: 'WeekPicker 完成回调' }
						]}>
						<div class="demo-grid-2">
							<div>
								<div class="demo-field-title">DatePicker (PC)</div>
								<DatePicker bind:startTime bind:endTime />
							</div>
							<div>
								<div class="demo-field-title">TimePicker (自适应 {platform})</div>
								<TimePicker bind:startTime bind:endTime />
							</div>
							<div>
								<div class="demo-field-title">MobileDatePicker</div>
								<MobileDatePicker bind:startTime bind:endTime />
							</div>
							<div>
								<div class="demo-field-title">WeekPicker</div>
								<WeekPicker ondone={(w) => (weekResult = `第 ${w.weekNumber} 周: ${w.startDate} ~ ${w.endDate}`)} />
							</div>
						</div>
						<div class="demo-muted" style="margin-top: 16px;">
							<div>当前范围：{startTime} ~ {endTime}</div>
							{#if weekResult}<div>周选择结果：{weekResult}</div>{/if}
						</div>
					</DemoBlock>
				{:else if activeSection === 'file'}
					<DemoBlock
						title="文件选择、上传与图片预览"
						desc="支持拖拽上传与 Fancybox 预览"
						code={fileCode}
						api={[
							{ prop: 'uploadHandler', type: '(file, params) => Promise<any>', default: '-', desc: '自定义上传处理函数' },
							{ prop: 'showDialog()', type: 'method', default: '-', desc: '打开 FileUploadDialog' },
							{ prop: 'imgs', type: 'string | string[]', default: '-', desc: 'ImgPreviewer 图片列表' }
						]}>
						<div class="demo-grid-2">
							<div>
								<div class="demo-row">
									<FileSelector
										onFileSelected={(files) => {
											selectedFilesText = Array.from(files).map((f) => f.name).join(', ');
										}} />
									<ImageSelector />
								</div>
								<div class="demo-muted" style="margin-top: 10px;">已选：{selectedFilesText}</div>
							</div>
							<div>
								<FileUpload uploadHandler={mockUpload} onsuccess={(r) => notify.success(`上传完成: ${r.name}`)} />
								<div style="margin-top: 12px;">
									<button type="button" class="sd-btn sd-btn-primary sd-btn-sm" onclick={() => uploadDialogRef?.showDialog()}>
										打开上传弹窗
									</button>
								</div>
							</div>
						</div>
						<div style="margin-top: 16px;">
							<ImgPreviewer imgs={[previewSvg1, previewSvg2]} style="height: 110px;" />
						</div>
					</DemoBlock>
				{:else if activeSection === 'charts'}
					<div class="demo-stack">
						<DemoBlock
							title="G2Plot 图表封装"
							desc="自动响应 Light / Dark 主题与销毁清理"
							code={chartsCode}
							api={[
								{ prop: 'data', type: 'Record<string, any>[]', default: '[]', desc: '图表数据源' },
								{ prop: 'options', type: 'Partial<PlotOptions>', default: '{}', desc: 'G2Plot 透传配置' },
								{ prop: 'theme', type: "'light' | 'dark'", default: 'context', desc: '覆盖全局主题' }
							]}>
							<div class="demo-grid-2">
								<Card title="Line 折线图"><Line data={timeSeries} showFirstArea /></Card>
								<Card title="Area 面积图"><Area data={timeSeries} xField="time" seriesField="category" /></Card>
								<Card title="Column 柱状图"><Column data={categoryData} /></Card>
								<Card title="Bar 条形图"><Bar data={barData} xField="request" yField="router" /></Card>
								<Card title="Pie 饼图"><Pie data={categoryData} onelementclick={(d) => notify.info?.(`点击: ${d.type}`)} /></Card>
								<Card title="Rose 玫瑰图"><Rose data={categoryData} xField="type" yField="value" /></Card>
								<Card title="Funnel 漏斗图"><Funnel data={funnelData} /></Card>
								<Card title="Gauge & Progress">
									<Gauge percent={72} />
									<div style="margin-top: 12px;"><Progress percent={0.68} /></div>
								</Card>
								<Card title="MiniLine 迷你折线图"><MiniLine data={categoryData} xField="type" yField="value" seriesField="" /></Card>
								<Card title="Node & WordCloud">
									<Node data={nodeData} />
									<WordCloud data={wordCloudData} />
								</Card>
								<Card title="Map 省份分布图">
									<Map data={mapProvinceData} geoDataUrl="/static/data/china.json" />
								</Card>
								<Card title="MapCity 城市散点图">
									<MapCity
										data={mapCityData}
										geoDataUrl="/static/data/world.geo.json"
										cityDataUrl="/static/data/china-pm.json" />
								</Card>
							</div>
						</DemoBlock>
					</div>
				{:else if activeSection === 'editors'}
					<DemoBlock
						title="MonacoEditor & ConfigEditor"
						desc="支持编辑、只读与 Diff 对比模式"
						code={editorsCode}
						api={[
							{ prop: 'mode', type: "'edit' | 'read' | 'compare'", default: "'edit'", desc: '编辑器模式' },
							{ prop: 'language', type: 'string', default: "'yaml'", desc: '语法高亮语言' },
							{ prop: 'loader / poster', type: '() => Promise<any>', default: '-', desc: 'ConfigEditor 读写回调' }
						]}>
						<div class="demo-stack">
							<div>
								<div class="demo-row" style="margin-bottom: 12px;">
									{#each ['edit', 'compare', 'read'] as m}
										<button
											type="button"
											class="sd-btn sd-btn-sm {monacoMode === m ? 'sd-btn-primary' : 'sd-btn-light'}"
											onclick={() => (monacoMode = m as 'edit' | 'compare' | 'read')}>
											{m}
										</button>
									{/each}
								</div>
								<div style="height: 260px;">
									<MonacoEditor bind:value={monacoValue} mode={monacoMode} />
								</div>
							</div>
							<ConfigEditor loader={loadDemoConfig} poster={saveDemoConfig} />
							<Card title="MarkdownEditor (Vditor)">
								<MarkdownEditor bind:value={markdownValue} minHeight={360} />
							</Card>
							<Card title="TextEditor (TinyMCE)">
								<TextEditor bind:value={richTextValue} height={240} />
							</Card>
						</div>
					</DemoBlock>
				{/if}
			</main>
		</div>
	</div>

	<Dialog bind:this={dialogRef} title="通用弹窗">
		<p style="margin: 0;">这是一个开箱即用的 Svelte 5 Runes 弹窗组件，支持毛玻璃遮罩与自适应主题。</p>
	</Dialog>
	<ConfirmDialog bind:this={confirmRef} />
	<Prompt bind:this={promptRef} onsubmit={(text) => notify.success(`提交内容: ${text}`)} />
	<FileUploadDialog bind:this={uploadDialogRef} uploadHandler={mockUpload} />
</DashboardProvider>

<style>
	:global(body) {
		margin: 0;
	}
	.demo-shell {
		min-height: 100vh;
		background-color: var(--sd-bg);
		color: var(--sd-text);
		overflow-x: clip;
	}
	.demo-header {
		position: sticky;
		top: 0;
		z-index: 100;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 12px;
		padding: 14px 28px;
		background: var(--sd-glass);
		backdrop-filter: blur(18px);
		border-bottom: 1px solid var(--sd-border);
	}
	.demo-brand {
		display: flex;
		align-items: center;
		gap: 12px;
	}
	.demo-logo {
		width: 38px;
		height: 38px;
		border-radius: 12px;
		background: linear-gradient(135deg, var(--sd-primary), #7b61ff);
		color: #ffffff;
		font-weight: 700;
		font-size: 1.125rem;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 6px 16px rgba(65, 95, 255, 0.28);
	}
	.demo-brand-title {
		display: flex;
		align-items: center;
		gap: 8px;
		font-weight: 600;
		font-size: 1rem;
	}
	.demo-brand-sub {
		font-size: 0.75rem;
		color: var(--sd-text-muted);
	}
	.demo-controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px;
	}
	.demo-toast {
		position: fixed;
		top: 74px;
		right: 24px;
		z-index: 2000;
		padding: 8px 12px;
		border-radius: var(--sd-radius-pill);
		background: var(--sd-surface);
		border: 1px solid var(--sd-border);
		box-shadow: var(--sd-shadow-md);
	}
	.demo-layout {
		max-width: 1320px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 220px 1fr;
		gap: 24px;
		padding: 24px 28px 48px 28px;
	}
	.demo-sidebar {
		position: sticky;
		top: 88px;
		align-self: start;
		background: var(--sd-surface);
		border: 1px solid var(--sd-border);
		border-radius: var(--sd-radius-lg);
		padding: 14px;
		display: flex;
		flex-direction: column;
		gap: 4px;
		box-shadow: var(--sd-shadow-sm);
	}
	.demo-nav-label {
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--sd-text-muted);
		padding: 6px 10px 8px 10px;
	}
	.demo-nav-item {
		border: none;
		background: transparent;
		color: var(--sd-text-secondary);
		font-family: var(--sd-font);
		font-size: 0.875rem;
		font-weight: 500;
		padding: 9px 12px;
		border-radius: 10px;
		text-align: left;
		cursor: pointer;
		transition: background-color 0.15s var(--sd-ease), color 0.15s var(--sd-ease);
	}
	.demo-nav-item:hover:not(.active) {
		background-color: var(--sd-surface-2);
		color: var(--sd-text);
	}
	.demo-nav-item.active {
		background-color: var(--sd-primary-soft);
		color: var(--sd-primary);
		font-weight: 600;
	}
	.demo-main {
		min-width: 0;
	}
	.demo-hero {
		background: linear-gradient(135deg, var(--sd-surface) 0%, var(--sd-primary-soft) 100%);
		border: 1px solid var(--sd-border);
		border-radius: var(--sd-radius-xl);
		padding: 28px 32px;
		margin-bottom: 20px;
		box-shadow: var(--sd-shadow-sm);
	}
	.demo-hero h1 {
		margin: 12px 0 8px 0;
		font-size: clamp(1.25rem, 3vw, 1.625rem);
		font-weight: 700;
		letter-spacing: -0.02em;
	}
	.demo-hero p {
		margin: 0 0 18px 0;
		color: var(--sd-text-secondary);
		font-size: 0.9375rem;
	}
	.demo-stats {
		display: flex;
		flex-wrap: wrap;
		gap: 24px;
	}
	.demo-stat {
		display: flex;
		align-items: baseline;
		gap: 6px;
	}
	.demo-stat strong {
		font-size: 1.25rem;
		color: var(--sd-primary);
	}
	.demo-stat span {
		font-size: 0.8125rem;
		color: var(--sd-text-muted);
	}
	.demo-grid-2 {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
		gap: 18px;
	}
	.demo-grid-2 > :global(*) {
		min-width: 0;
	}
	.demo-stack {
		display: flex;
		flex-direction: column;
		gap: 18px;
	}
	.demo-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px;
	}
	.demo-muted {
		color: var(--sd-text-secondary);
		font-size: 0.875rem;
		margin: 0 0 12px 0;
	}
	.demo-field-title {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--sd-text-secondary);
		margin-bottom: 6px;
	}
	.demo-watermark-box {
		position: relative;
		height: 120px;
		border-radius: var(--sd-radius-md);
		border: 1px solid var(--sd-border);
		background: var(--sd-surface-2);
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		color: var(--sd-text-muted);
		font-size: 0.875rem;
	}
	@media (max-width: 900px) {
		.demo-header {
			padding: 12px 16px;
		}
		.demo-layout {
			grid-template-columns: 1fr;
			padding: 16px;
			gap: 16px;
		}
		.demo-sidebar {
			position: sticky;
			top: 67px;
			z-index: 90;
			flex-direction: row;
			overflow-x: auto;
			scrollbar-width: none;
			padding: 8px;
			border-radius: var(--sd-radius-pill);
		}
		.demo-sidebar::-webkit-scrollbar {
			display: none;
		}
		.demo-nav-item {
			white-space: nowrap;
			flex-shrink: 0;
			border-radius: var(--sd-radius-pill);
			padding: 7px 14px;
		}
		.demo-nav-label {
			display: none;
		}
		.demo-hero {
			padding: 20px 18px;
		}
	}
</style>
