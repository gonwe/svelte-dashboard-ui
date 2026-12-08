<script lang="ts">
	interface Props {
		label?: string;
	}

	let { label = 'Loading...' }: Props = $props();
</script>

<div class="sd-reload" role="status" aria-label={label}>
	<div class="sd-pulse"></div>
</div>

<style>
	.sd-reload {
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}
	.sd-pulse {
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background-color: var(--sd-primary);
		animation: sd-pulse 1.2s ease-in-out infinite;
	}
	@keyframes sd-pulse {
		0% {
			transform: scale(0.6);
			opacity: 0.9;
		}
		100% {
			transform: scale(1.2);
			opacity: 0;
		}
	}
</style>
