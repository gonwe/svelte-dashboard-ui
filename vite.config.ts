import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import path from 'node:path';

export default defineConfig({
	plugins: [svelte()],
	resolve: {
		alias: {
			$lib: path.resolve(__dirname, 'src/lib')
		}
	},
	build: {
		lib: {
			entry: {
				index: path.resolve(__dirname, 'src/lib/index.ts'),
				ui: path.resolve(__dirname, 'src/lib/ui/index.ts'),
				date: path.resolve(__dirname, 'src/lib/date/index.ts'),
				file: path.resolve(__dirname, 'src/lib/file/index.ts'),
				editors: path.resolve(__dirname, 'src/lib/editors/index.ts'),
				charts: path.resolve(__dirname, 'src/lib/charts/index.ts')
			},
			formats: ['es']
		},
		rollupOptions: {
			external: [
				'svelte',
				/^svelte\//,
				'@antv/g2plot',
				'g2',
				'monaco-editor',
				/^monaco-editor\//,
				'vditor',
				'@tinymce/tinymce-svelte',
				'@fancyapps/ui',
				'date-fns',
				/^date-fns\//,
				'chinese-days',
				'js-yaml',
				'thy-star-rating',
				'bootstrap'
			]
		}
	}
});
