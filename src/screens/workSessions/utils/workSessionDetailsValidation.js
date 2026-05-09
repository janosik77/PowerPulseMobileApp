export const validateWorkSessionEdit = (values, options = {}) => {
	const { isAdmin = false } = options;

	if (!values.projectId) return 'Select a project.';
	if (!values.startedAt) return 'Start date is required.';
	if (values.endedAt && new Date(values.endedAt) < new Date(values.startedAt)) {
		return 'End date cannot be earlier than start date.';
	}
	if (isAdmin && !values.employeeId) return 'Select an employee.';
	return null;
};
