<script lang="ts">
	interface Props {
		height?: string;
		label?: string;
	}

	let { height = '80vh', label = 'Loading...' }: Props = $props();
</script>

<div class="sd-landing" style:height={height} role="status" aria-label={label}>
	<div class="sd-landing-ring"></div>
</div>

<style>
	.sd-landing {
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.sd-landing-ring {
		width: 42px;
		height: 42px;
		border-radius: 50%;
		border: 3px solid var(--sd-primary-soft);
		border-top-color: var(--sd-primary);
		animation: sd-landing-spin 0.8s linear infinite;
	}
	@keyframes sd-landing-spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>
