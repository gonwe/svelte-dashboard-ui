<script lang="ts">
	import { getHolidaysInRange } from 'chinese-days';

	interface Props {
		name?: string;
		avatar?: string;
	}

	let { name = '用户', avatar = '' }: Props = $props();

	function getGreeting(): string {
		const hour = new Date().getHours();
		if (hour < 12) return '早上好';
		if (hour < 18) return '下午好';
		return '晚上好';
	}

	function getEncouragement(): string {
		const encouragements = [
			'今天又是充满希望的一天，加油！',
			'你的努力终将开花结果！',
			'每一次挑战，都是成长的机会！',
			'哪怕是微小的进步，也是向前迈进！',
			'保持自信，你比自己想象的更强大！',
			'困难只是暂时的，坚持就会看到曙光！',
			'成功的秘诀就是永不放弃！',
			'你的梦想值得你为之奋斗！',
			'不怕慢，就怕停，坚持就有可能！',
			'每一次努力，都会让未来的自己感激现在的你！',
			'用心去做每一件事，你的努力不会被辜负！',
			'保持热爱，奔赴属于自己的星辰大海！',
			'失败只是成功的垫脚石，继续前进！',
			'你的坚持，正在悄悄改变世界！',
			'不要低估自己，你拥有无限可能！',
			'今天的你，一定比昨天更优秀！',
			'所有的伟大，都是从一点一滴积累而来的！',
			'别害怕失败，每一次尝试都是向成功迈进！',
			'人生没有白走的路，每一步都算数！',
			'相信自己，每一天都是新的开始！'
		];

		const today = new Date();
		const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
		return encouragements[seed % encouragements.length];
	}

	function getTodayInfo(): { date: string; weekday: string; isHoliday: boolean; holidayName?: string } {
		const today = new Date();
		const month = today.getMonth() + 1;
		const day = today.getDate();
		const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
		const weekday = weekdays[today.getDay()];
		const dateStr = `${month}月${day}日`;
		const holidays = getHolidaysInRange(today, today);
		const isHolidayToday = holidays.length > 0;
		const holidayName = isHolidayToday ? holidays[0] : undefined;

		return { date: dateStr, weekday, isHoliday: isHolidayToday, holidayName };
	}

	const todayInfo = getTodayInfo();
	const initials = $derived((name || 'U').slice(0, 1).toUpperCase());
</script>

<div class="sd-welcome">
	<div class="sd-welcome-glow"></div>
	<div class="sd-welcome-inner">
		{#if avatar}
			<img src={avatar} class="sd-welcome-avatar" alt="用户头像" />
		{:else}
			<div class="sd-welcome-avatar sd-welcome-fallback">{initials}</div>
		{/if}

		<div class="sd-welcome-content">
			<div class="sd-welcome-meta">
				<span class="sd-badge sd-badge-primary">
					{todayInfo.date} · {todayInfo.weekday}
				</span>
				{#if todayInfo.isHoliday}
					<span class="sd-badge sd-badge-success">节假日</span>
				{/if}
			</div>
			<h2 class="sd-welcome-title">{getGreeting()}，{name}</h2>
			<p class="sd-welcome-sub">{getEncouragement()}</p>
		</div>
	</div>
</div>

<style>
	.sd-welcome {
		position: relative;
		overflow: hidden;
		background: var(--sd-surface);
		border: 1px solid var(--sd-border);
		border-radius: var(--sd-radius-lg);
		padding: 24px 28px;
		box-shadow: var(--sd-shadow-sm);
		margin-bottom: 16px;
	}
	.sd-welcome-glow {
		position: absolute;
		top: -60px;
		right: -40px;
		width: 240px;
		height: 240px;
		background: radial-gradient(circle, var(--sd-primary-soft) 0%, transparent 70%);
		pointer-events: none;
	}
	.sd-welcome-inner {
		position: relative;
		display: flex;
		align-items: center;
		gap: 20px;
	}
	.sd-welcome-avatar {
		width: 60px;
		height: 60px;
		border-radius: 50%;
		object-fit: cover;
		flex-shrink: 0;
		box-shadow: 0 6px 16px rgba(65, 95, 255, 0.22);
	}
	.sd-welcome-fallback {
		display: flex;
		align-items: center;
		justify-content: center;
		background: linear-gradient(135deg, var(--sd-primary), #7b61ff);
		color: #ffffff;
		font-size: 1.35rem;
		font-weight: 600;
	}
	.sd-welcome-content {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}
	.sd-welcome-meta {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 2px;
	}
	.sd-welcome-title {
		margin: 0;
		font-size: 1.25rem;
		font-weight: 600;
		color: var(--sd-text);
		letter-spacing: -0.01em;
	}
	.sd-welcome-sub {
		margin: 0;
		font-size: 0.9rem;
		color: var(--sd-text-secondary);
	}
	@media (max-width: 640px) {
		.sd-welcome {
			padding: 18px 16px;
		}
		.sd-welcome-inner {
			gap: 14px;
		}
		.sd-welcome-avatar {
			width: 46px;
			height: 46px;
			font-size: 1.1rem;
		}
		.sd-welcome-title {
			font-size: 1.0625rem;
		}
	}
</style>
