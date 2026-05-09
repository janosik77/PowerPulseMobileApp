export function isAdminUser(user) {
	return (
		user?.role === 'ADMIN' || user?.roleName === 'ADMIN' || user?.roleId === 1
	);
}

export function formatDateTime(dateStr) {
	if (!dateStr) return '—';
	return new Date(dateStr).toLocaleString('en-US', {
		day: '2-digit',
		month: '2-digit',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
	});
}

export function calcDuration(startedAt, endedAt) {
	if (!startedAt) return '—';
	const start = new Date(startedAt);
	const end = endedAt ? new Date(endedAt) : new Date();
	const diff = end - start;
	const h = Math.floor(diff / 3600000);
	const m = Math.floor((diff % 3600000) / 60000);
	return `${h}h ${m}m`;
}

export function getSessionProjectName(session) {
	return session.projectName ?? `Project #${session.projectId}`;
}
