export function formatDuration(startedAt, endedAt) {
	if (!startedAt) return '—';
	const start = new Date(startedAt);
	const end = endedAt ? new Date(endedAt) : new Date();
	const diffMs = end - start;
	if (diffMs < 0) return '—';
	const h = Math.floor(diffMs / 3600000);
	const m = Math.floor((diffMs % 3600000) / 60000);
	const s = Math.floor((diffMs % 60000) / 1000);
	return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
}

export const isAdminUser = (user) =>
	user?.role === 'ADMIN' || user?.roleName === 'ADMIN' || user?.roleId === 1;

export const canEditSession = (session, user, isAdmin) =>
	isAdmin || (session != null && session.employeeId === user?.employeeId);

export const formatDateTime = (value) =>
	value
		? new Date(value).toLocaleString('pl-PL', {
				dateStyle: 'medium',
				timeStyle: 'short',
			})
		: '—';

export const getSessionProjectName = (session) =>
	session?.projectName ??
	session?.project?.name ??
	`Project #${session?.projectId}`;

export const getSessionEmployeeName = (session) =>
	session?.employeeName ??
	session?.employee?.fullName ??
	`#${session?.employeeId}`;

export const getInitialEditValues = (session) => ({
	note: session?.note ?? '',
	startedAt: session?.startedAt
		? new Date(session.startedAt).toISOString().slice(0, 16)
		: '',
	endedAt: session?.endedAt
		? new Date(session.endedAt).toISOString().slice(0, 16)
		: '',
	projectId: session?.projectId ?? null,
	employeeId: session?.employeeId ?? null,
	projectName: session?.projectName ?? `Project #${session?.projectId}`,
	employeeName: session?.employeeName ?? `Employee #${session?.employeeId}`,
});
