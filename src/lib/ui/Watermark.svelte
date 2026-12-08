<script lang="ts">
	import { getDashboardConfig, type ThemeMode } from '../context.svelte.js';

	interface WatermarkStyle {
		fontSize: string;
		fontFamily: string;
		rotation: number;
		tileSize: { width: number; height: number };
	}

	interface Props {
		fullscreen?: boolean;
		text?: string;
		theme?: ThemeMode;
		style?: WatermarkStyle;
	}

	let {
		fullscreen = false,
		text = 'Watermark',
		theme,
		style = {
			fontSize: '16px',
			fontFamily: 'Arial, sans-serif',
			rotation: 20,
			tileSize: { width: 200, height: 120 }
		}
	}: Props = $props();

	const config = getDashboardConfig();
	const activeTheme = $derived(theme ?? config.theme);
	const color = $derived(activeTheme === 'dark' ? '#aaa' : '#000');

	let canvas: HTMLCanvasElement;

	function createWatermark() {
		if (!canvas) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const { width, height } = canvas;
		const { fontSize, fontFamily, rotation, tileSize } = style;

		ctx.clearRect(0, 0, width, height);
		ctx.save();
		ctx.fillStyle = color;
		ctx.globalAlpha = 0.1;
		ctx.font = `${fontSize} ${fontFamily}`;
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';

		const { width: tileWidth, height: tileHeight } = tileSize;
		for (let x = 0; x < width; x += tileWidth) {
			for (let y = 0; y < height; y += tileHeight) {
				ctx.save();
				ctx.translate(x + tileWidth / 2, y + tileHeight / 2);
				ctx.rotate((rotation * Math.PI) / 180);
				ctx.fillText(text, 0, 0);
				ctx.restore();
			}
		}

		ctx.restore();
	}

	$effect(() => {
		// track reactive dependencies
		void color;
		void text;
		void style;
		void fullscreen;

		if (!canvas) return;

		if (fullscreen) {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
			canvas.style.width = '100vw';
			canvas.style.height = '100vh';
			canvas.style.position = 'fixed';
			createWatermark();
			return;
		}

		const observer = new ResizeObserver(() => {
			if (canvas?.parentElement) {
				const parentRect = canvas.parentElement.getBoundingClientRect();
				canvas.width = parentRect.width;
				canvas.height = parentRect.height;
				canvas.style.width = `${parentRect.width}px`;
				canvas.style.height = `${parentRect.height}px`;
				createWatermark();
			}
		});

		if (canvas.parentElement) {
			observer.observe(canvas.parentElement);
		}
		createWatermark();

		return () => {
			observer.disconnect();
		};
	});
</script>

<canvas bind:this={canvas} class:watermark={!fullscreen} class:watermark-fullscreen={fullscreen}></canvas>

<style>
	.watermark {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		z-index: 1000000;
	}

	.watermark-fullscreen {
		position: fixed;
		top: 0;
		left: 0;
		width: 100vw;
		height: 100vh;
		pointer-events: none;
		z-index: 1000000;
	}
</style>
