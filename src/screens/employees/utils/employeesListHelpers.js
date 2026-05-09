export function getEmployeeFullName(emp) {
	return (
		emp.fullName ||
		`${emp.person?.firstName ?? emp.firstName ?? ''} ${emp.person?.lastName ?? emp.lastName ?? ''}`.trim()
	);
}

export function getEmployeeJobTitle(emp) {
	return emp.employment?.jobTitle ?? emp.jobTitle ?? '';
}

export function getEmployeeDepartment(emp) {
	return emp.employment?.department ?? emp.department ?? '';
}

export function getEmployeeStatus(emp) {
	return emp.employment?.status ?? emp.status ?? 0;
}

export function getEmployeeInitials(emp) {
	const fullName = getEmployeeFullName(emp);
	const parts = fullName.split(' ');
	return `${parts[0]?.[0] ?? ''}${parts[1]?.[0] ?? ''}`.toUpperCase() || '??';
}

export function filterAndSortEmployees(employees, search, activeSort) {
	const list = Array.isArray(employees) ? employees : [];
	const query = (search ?? '').toLowerCase();

	return list
		.filter((emp) => {
			if (!query) return true;
			const name = getEmployeeFullName(emp).toLowerCase();
			const title = getEmployeeJobTitle(emp).toLowerCase();
			const dept = getEmployeeDepartment(emp).toLowerCase();
			return (
				name.includes(query) || title.includes(query) || dept.includes(query)
			);
		})
		.sort((a, b) => {
			if (activeSort === 'name') {
				return getEmployeeFullName(a).localeCompare(getEmployeeFullName(b));
			}
			if (activeSort === 'status') {
				return getEmployeeStatus(a) - getEmployeeStatus(b);
			}
			return 0;
		});
}
