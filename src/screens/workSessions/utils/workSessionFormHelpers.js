export function toLocalInput(date) {
	if (!date) return '';
	const d = new Date(date);
	if (isNaN(d.getTime())) return '';
	const pad = (n) => String(n).padStart(2, '0');
	return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(
		d.getHours(),
	)}:${pad(d.getMinutes())}`;
}

export function parseToISO(str) {
	if (!str) return null;
	const raw = String(str).trim();
	if (!raw) return null;

	// Accept both ISO-like input and user-friendly formats.
	const isoLike = raw.match(/^(\d{4})-(\d{2})-(\d{2})[T\s](\d{2}):(\d{2})$/);
	if (isoLike) {
		const [, y, m, d, hh, mm] = isoLike;
		const parsed = new Date(
			Number(y),
			Number(m) - 1,
			Number(d),
			Number(hh),
			Number(mm),
			0,
			0,
		);
		return isNaN(parsed.getTime()) ? null : parsed.toISOString();
	}

	const plLike = raw.match(
		/^(\d{2})[.\-/](\d{2})[.\-/](\d{4})\s+(\d{2}):(\d{2})$/,
	);
	if (plLike) {
		const [, d, m, y, hh, mm] = plLike;
		const parsed = new Date(
			Number(y),
			Number(m) - 1,
			Number(d),
			Number(hh),
			Number(mm),
			0,
			0,
		);
		return isNaN(parsed.getTime()) ? null : parsed.toISOString();
	}

	const d = new Date(raw);
	return isNaN(d.getTime()) ? null : d.toISOString();
}

export function getInitialEmployee(user) {
	if (!user) return null;
	return {
		id: user.employeeId,
		name: user.name ?? user.email ?? `Employee #${user.employeeId}`,
	};
}

export function mapEmployeesToPickerItems(data) {
	return (data || []).map((e) => ({
		id: e.id ?? e.employeeId,
		name: e.fullName ?? e.name ?? `Employee #${e.id}`,
	}));
}
