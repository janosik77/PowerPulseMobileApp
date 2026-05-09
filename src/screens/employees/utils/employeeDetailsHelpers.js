export function formatDate(dateObj) {
	if (!dateObj) return '—';
	if (typeof dateObj === 'string') {
		const d = new Date(dateObj);
		if (!Number.isNaN(d.getTime())) {
			return d.toLocaleDateString('en-GB', {
				day: '2-digit',
				month: 'short',
				year: 'numeric',
			});
		}
		return dateObj;
	}
	if (dateObj.year && dateObj.month && dateObj.day) {
		return `${String(dateObj.day).padStart(2, '0')} ${new Date(dateObj.year, dateObj.month - 1).toLocaleDateString('en-GB', { month: 'short' })} ${dateObj.year}`;
	}
	return '—';
}

export function normalizeEmployee(employee) {
	const person = employee.person ?? {
		firstName: employee.firstName,
		lastName: employee.lastName,
		phone: employee.phone,
		email: employee.email,
		avatarUrl: employee.avatarUrl,
		dateOfBirth: employee.dateOfBirth,
		address: employee.address,
	};
	const employment = employee.employment ?? {
		hireDate: employee.hireDate,
		terminatedAt: employee.terminatedAt,
		department: employee.department,
		jobTitle: employee.jobTitle,
		status: employee.status,
		hourlyWage: employee.hourlyWage,
		currency: employee.currency,
		accountNumber: employee.accountNumber,
		vacationDaysPerYear: employee.vacationDaysPerYear,
		remainingVacationDays: employee.remainingVacationDays,
	};
	const userAccount = employee.user ?? {};
	const address = person.address ?? {};

	return {
		person,
		employment,
		userAccount,
		address,
	};
}

export function getEmployeeFullName(employee, person) {
	const firstName = person?.firstName ?? '';
	const lastName = person?.lastName ?? '';
	return (
		employee.fullName ||
		`${firstName} ${lastName}`.trim() ||
		`Employee #${employee.id}`
	);
}

export function getEmployeeInitials(person) {
	const firstName = person?.firstName ?? '';
	const lastName = person?.lastName ?? '';
	return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase() || 'EM';
}

export function hasEmployeeAddress(address) {
	return !!(address?.street || address?.city || address?.country);
}

export function isAdminUser(currentUser) {
	return (
		currentUser?.roleId === 1 ||
		currentUser?.role === 'ADMIN' ||
		currentUser?.roleName === 'ADMIN'
	);
}
