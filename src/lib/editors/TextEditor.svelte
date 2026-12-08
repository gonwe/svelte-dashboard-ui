<script lang="ts">
	import Editor from '@tinymce/tinymce-svelte';

	interface Props {
		value?: string;
		height?: number;
		toolbar?: string;
		apiKey?: string;
		scriptSrc?: string;
		conf?: Record<string, any>;
	}

	let {
		value = $bindable(''),
		height = 200,
		toolbar = 'code undo redo restoredraft | cut copy paste pastetext | forecolor backcolor bold italic underline strikethrough link anchor | alignleft aligncenter alignright alignjustify outdent indent | styleselect formatselect fontselect fontsizeselect | bullist numlist | blockquote subscript superscript removeformat | table image media charmap emoticons hr pagebreak insertdatetime print preview | fullscreen | bdmap indent2em lineheight formatpainter axupimgs importword kityformula-editor',
		apiKey = 'no-api-key',
		scriptSrc = undefined,
		conf: customConf = {}
	}: Props = $props();

	const conf = $derived({
		language: 'zh_CN',
		menubar: false,
		height,
		plugins: [
			'autolink',
			'lists',
			'link',
			'image',
			'charmap',
			'preview',
			'anchor',
			'searchreplace',
			'visualblocks',
			'wordcount'
		],
		toolbar,
		...customConf
	});
</script>

<Editor {scriptSrc} {apiKey} {conf} bind:value />
