export const mapWorkSessionEditToPayload = (values, options = {}) => {
	const { isAdmin = false, session } = options;
	const resolvedEmployeeId = isAdmin
		? Number(values.employeeId)
		: session?.employeeId;

	return {
		employeeId: resolvedEmployeeId,
		projectId: Number(values.projectId),
		startedAt: new Date(values.startedAt).toISOString(),
		endedAt: values.endedAt ? new Date(values.endedAt).toISOString() : null,
		note: values.note.trim() || null,
		status: session?.status,
	};
};
