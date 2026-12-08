<script lang="ts">
	interface Props {
		label?: string;
	}

	let { label = 'Loading...' }: Props = $props();
</script>

<div class="sd-loading" role="status" aria-label={label}>
	<div class="sd-spinner"></div>
</div>

<style>
	.sd-loading {
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}
	.sd-spinner {
		width: 32px;
		height: 32px;
		border-radius: 50%;
		border: 3px solid var(--sd-primary-soft);
		border-top-color: var(--sd-primary);
		animation: sd-spin 0.8s linear infinite;
	}
	@keyframes sd-spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>
