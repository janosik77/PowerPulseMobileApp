import { getResolvedProjectId } from './taskFormHelpers';

export function validateTaskForm(values, options = {}) {
	if (!values.title.trim()) {
		return 'Task title is required.';
	}

	const resolvedProjectId = getResolvedProjectId(
		values,
		options.paramProjectId,
		options.task,
	);
	if (!resolvedProjectId) {
		return 'Wybierz projekt.';
	}

	return null;
}
