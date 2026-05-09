import theme from '../../../theme';

export function formatDuration(seconds) {
	const h = Math.floor(seconds / 3600);
	const m = Math.floor((seconds % 3600) / 60);
	const s = seconds % 60;
	return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
}

export function secondsFromDate(dateStr) {
	if (!dateStr) return 0;
	return Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
}

export function getDisplayName(user) {
	return user
		? `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() ||
				user.login ||
				user.username ||
				user.email ||
				'User'
		: 'User';
}

export function getGreeting() {
	const h = new Date().getHours();
	if (h < 12) return 'Good morning';
	if (h < 18) return 'Hello';
	return 'Good evening';
}

export function getTaskPriorityColor(priority) {
	return priority === 2 || priority === 'high'
		? theme.colors.priorityHigh
		: priority === 1 || priority === 'medium'
			? theme.colors.priorityMedium
			: theme.colors.priorityLow;
}
