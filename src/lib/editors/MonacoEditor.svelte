<script lang="ts">
	import yaml from 'js-yaml';
	import * as monaco from 'monaco-editor';
	import { onMount } from 'svelte';
	import { getDashboardConfig, type ThemeMode } from '../context.svelte.js';
	import { MONACO_FONT_FAMILY } from '../internal/constants.js';

	export interface MonacoActions {
		clearModify: () => void;
		setOriginal: (text: string) => void;
		getOriginal: () => string;
		getValueText: () => string;
	}

	interface Props {
		value?: Record<string, any> | string;
		theme?: ThemeMode;
		mode?: 'edit' | 'read' | 'compare';
		onInitialize?: ((actions: MonacoActions) => void) | null;
		objectMode?: boolean;
		language?: string;
		ignoredKeys?: string[];
		parseError?: Error | null;
		editorOptions?: monaco.editor.IStandaloneEditorConstructionOptions;
		diffEditorOptions?: monaco.editor.IDiffEditorConstructionOptions;
		from?: string;
		to?: string;
	}

	let {
		value = $bindable<Record<string, any> | string>(''),
		theme,
		mode = 'edit',
		onInitialize = null,
		objectMode = false,
		language = 'yaml',
		ignoredKeys = ['id', 'createdAt', 'updatedAt'],
		parseError = $bindable<Error | null>(null),
		editorOptions = {},
		diffEditorOptions = {},
		from = '',
		to = ''
	}: Props = $props();

	const config = getDashboardConfig();
	const activeTheme = $derived(theme ?? config.theme);

	let editor: monaco.editor.IStandaloneCodeEditor | undefined;
	let diffEditor: monaco.editor.IStandaloneDiffEditor | undefined;
	let editorElement: HTMLDivElement | null = null;
	let diffEditorElement: HTMLDivElement | null = null;
	let original = '';

	const commonEditorOptions: monaco.editor.IStandaloneEditorConstructionOptions = {
		fontFamily: MONACO_FONT_FAMILY,
		insertSpaces: true,
		detectIndentation: true,
		...editorOptions
	};

	const commonDiffEditorOptions: monaco.editor.IDiffEditorConstructionOptions = {
		fontFamily: MONACO_FONT_FAMILY,
		renderSideBySide: false,
		...diffEditorOptions
	};

	export const actions: MonacoActions = {
		clearModify: () => {},
		setOriginal: (text: string) => {
			original = text;
		},
		getOriginal: () => original,
		getValueText: () => {
			if (typeof value === 'string') return value;
			const v = { ...value };
			ignoredKeys.forEach((key) => delete v[key]);
			return yaml.dump(v);
		}
	};

	export function gotoLineAndColumn(line: number, column: number) {
		if (!editor) return;
		editor.focus();
		editor.revealLineInCenterIfOutsideViewport(Math.max(1, line));
		editor.setPosition({ lineNumber: Math.max(1, line), column: Math.max(1, column) });
	}

	export function update(newValue: Record<string, any> | string) {
		if (typeof newValue === 'string') {
			editor?.getModel()?.setValue(newValue);
		} else {
			const updatedValue = { ...newValue };
			ignoredKeys.forEach((key) => delete updatedValue[key]);
			editor?.getModel()?.setValue(yaml.dump(updatedValue));
		}
		editor?.updateOptions({ readOnly: true });
	}

	function updateLayout(currentMode: 'edit' | 'read' | 'compare') {
		const targetMode = currentMode === 'read' ? 'edit' : currentMode;
		[
			{ element: editorElement, instance: editor, type: 'edit' },
			{ element: diffEditorElement, instance: diffEditor, type: 'compare' }
		].forEach(({ element, instance, type: t }) => {
			if (element && instance && element.parentElement) {
				const isVisible = targetMode === t;
				instance.layout({
					width: element.parentElement.clientWidth,
					height: isVisible ? element.parentElement.clientHeight : 0
				});
				element.style.display = isVisible ? 'block' : 'none';
			}
		});
		if (editor) {
			editor.updateOptions({ readOnly: currentMode === 'read' });
		}
	}

	$effect(() => {
		updateLayout(mode);
	});

	$effect(() => {
		monaco.editor.setTheme(activeTheme === 'light' ? 'vs' : 'vs-dark');
	});

	onMount(() => {
		monaco.languages.register({ id: 'zh-cn' });
		original = actions.getValueText();
		const isObjMode = objectMode || typeof value === 'object';

		const model = monaco.editor.createModel(original, language);
		const originalModel = monaco.editor.createModel(original, language);
		const monacoTheme = activeTheme === 'light' ? 'vs' : 'vs-dark';

		editor = monaco.editor.create(editorElement!, {
			model,
			theme: monacoTheme,
			...commonEditorOptions
		});

		if (diffEditorElement) {
			diffEditor = monaco.editor.createDiffEditor(diffEditorElement, {
				theme: monacoTheme,
				...commonDiffEditorOptions
			});
			if (from && to) {
				const fromModel = monaco.editor.createModel(from || original, language);
				const toModel = monaco.editor.createModel(to || original, language);
				diffEditor.setModel({ original: fromModel, modified: toModel });
			} else {
				diffEditor.setModel({ original: originalModel, modified: model });
			}
		}

		const layoutUpdater = () => updateLayout(mode);
		layoutUpdater();
		window.addEventListener('resize', layoutUpdater);

		actions.clearModify = () => model.setValue(original);

		model.onDidChangeContent(() => {
			parseError = null;
			try {
				value = isObjMode ? (yaml.load(model.getValue()) as Record<string, any>) : model.getValue();
				if (!isObjMode && ['yaml', 'json'].includes(language)) {
					yaml.load(model.getValue());
				}
			} catch (error) {
				parseError = error as Error;
			}
		});

		onInitialize?.(actions);

		return () => {
			if (diffEditor) {
				diffEditor.setModel(null);
				diffEditor.dispose();
			}
			model.dispose();
			editor?.dispose();
			originalModel.dispose();
			window.removeEventListener('resize', layoutUpdater);
		};
	});
</script>

<div bind:this={diffEditorElement} style="display: none;"></div>
<div bind:this={editorElement}></div>

{#if parseError}
	<div class="alert alert-danger" role="alert">
		<pre><code>{parseError}</code></pre>
	</div>
{/if}
