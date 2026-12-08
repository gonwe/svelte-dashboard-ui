<script lang="ts">
	import { onDestroy } from 'svelte';
	import { Fancybox } from '@fancyapps/ui';
	import '@fancyapps/ui/dist/fancybox/fancybox.css';

	interface Props {
		imgs: string[] | string;
		alt?: string;
		url?: string;
		style?: string;
	}

	let { imgs, alt = '', url = '', style = 'height: 200px;' }: Props = $props();

	$effect(() => {
		if (!imgs) return;
		const list = typeof imgs === 'string' ? [imgs] : imgs;
		for (const img of list) {
			const image = new Image();
			image.src = `${url}${img}`;
		}
		const timer = setTimeout(() => {
			Fancybox.bind('[data-fancybox]', {});
		}, 10);
		return () => {
			clearTimeout(timer);
		};
	});

	onDestroy(() => {
		Fancybox.close();
	});
</script>

{#if imgs}
	<div id="myGallery">
		{#if typeof imgs === 'string'}
			<a href={`${url}${imgs}`} data-fancybox="gallery">
				<img src={`${url}${imgs}`} {alt} {style} />
			</a>
		{:else}
			{#each imgs as img, index}
				<a href={`${url}${img}`} data-fancybox="gallery">
					<img src={`${url}${img}`} alt={alt + index} {style} />
				</a>
			{/each}
		{/if}
	</div>
{/if}

<style>
	#myGallery {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		justify-content: flex-start;
	}

	#myGallery a {
		display: block;
		border-radius: 14px;
		overflow: hidden;
		box-shadow: var(--sd-shadow-sm);
		transition: transform 0.2s var(--sd-ease), box-shadow 0.2s var(--sd-ease);
	}

	#myGallery a:hover {
		transform: translateY(-2px);
		box-shadow: var(--sd-shadow-md);
	}

	#myGallery img {
		display: block;
		max-height: 300px;
		object-fit: cover;
	}
</style>
