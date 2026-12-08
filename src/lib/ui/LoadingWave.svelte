<script lang="ts">
	interface Props {
		color?: string;
	}

	let { color = 'var(--sd-primary)' }: Props = $props();
</script>

<div class="sd-wave-wrap">
	<div class="sd-wave" style:background-color={color}></div>
	<div class="sd-wave" style:background-color={color}></div>
	<div class="sd-wave" style:background-color={color}></div>
</div>

<style>
	.sd-wave-wrap {
		display: inline-flex;
		justify-content: center;
		align-items: center;
		height: 36px;
		gap: 5px;
	}
	.sd-wave {
		width: 4px;
		height: 16px;
		border-radius: 9999px;
		opacity: 0.85;
		animation: sd-wave 1s ease-in-out infinite;
	}
	.sd-wave:nth-child(2) {
		animation-delay: 0.14s;
	}
	.sd-wave:nth-child(3) {
		animation-delay: 0.28s;
	}
	@keyframes sd-wave {
		0%,
		100% {
			transform: scaleY(0.75);
			opacity: 0.45;
		}
		50% {
			transform: scaleY(1.65);
			opacity: 1;
		}
	}
</style>
