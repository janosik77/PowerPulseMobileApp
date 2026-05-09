export function getLabelByValue(list, value) {
	return list.find((item) => item.value === value)?.label ?? '';
}

export function getInitialTaskFormValues({
	task = null,
	projectId = null,
	lockEmployee = false,
	preAssignedEmployeeId = null,
	employeeId = null,
} = {}) {
	const rawDueDate = task?.dueDate ?? task?.dueAt ?? null;
	const normalizedDueDate =
		typeof rawDueDate === 'string' ? rawDueDate.split('T')[0] : '';
	const normalizedAssignedEmployeeId =
		task?.assignedEmployee?.id ??
		task?.assignedToEmployee?.id ??
		task?.assignedToEmployeeId ??
		task?.assignedEmployeeId ??
		null;

	return {
		title: task?.title ?? '',
		description: task?.description ?? '',
		status: task?.status ?? 0,
		priority: task?.priority ?? 'MEDIUM',
		dueAt: normalizedDueDate,
		estimatedHours:
			task?.estimatedHours != null ? String(task.estimatedHours) : '',
		assignedToEmployeeId:
			preAssignedEmployeeId ??
			normalizedAssignedEmployeeId ??
			(lockEmployee ? employeeId : null),
		selectedProjectId: projectId ?? task?.projectId ?? null,
		showProjectPicker: false,
		showStatusPicker: false,
		showPriorityPicker: false,
		showEmployeePicker: false,
	};
}

export function getEmployeeLabel(values, employees) {
	return values.assignedToEmployeeId
		? (employees.find((employee) => employee.id === values.assignedToEmployeeId)
				?.name ?? `Employee #${values.assignedToEmployeeId}`)
		: 'Nieprzypisany';
}

export function getProjectLabel(values, projects) {
	return values.selectedProjectId
		? (projects.find((project) => project.id === values.selectedProjectId)
				?.name ?? `Projekt #${values.selectedProjectId}`)
		: 'Wybierz projekt...';
}

export function getResolvedProjectId(values, paramProjectId, task) {
	return values.selectedProjectId ?? paramProjectId ?? task?.projectId ?? null;
}

export function shouldShowProjectPicker(paramProjectId, isEdit) {
	return !paramProjectId && !isEdit;
}
