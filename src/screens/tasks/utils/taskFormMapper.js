import { getResolvedProjectId } from './taskFormHelpers';

export function mapTaskFormToPayload(values, options = {}) {
	const resolvedProjectId =
		options.resolvedProjectId ??
		getResolvedProjectId(values, options.paramProjectId, options.task);

	return {
		projectId: Number(resolvedProjectId),
		title: values.title.trim(),
		...(values.description.trim()
			? { description: values.description.trim() }
			: {}),
		status: values.status,
		priority: values.priority,
		...(values.dueAt.trim() ? { dueAt: values.dueAt.trim() } : {}),
		...(values.estimatedHours.trim()
			? { estimatedHours: parseInt(values.estimatedHours.trim(), 10) }
			: {}),
		...(values.assignedToEmployeeId
			? { assignedToEmployeeId: values.assignedToEmployeeId }
			: {}),
	};
}
