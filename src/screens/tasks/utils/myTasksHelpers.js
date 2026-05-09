import theme from '../../../theme';

export function getEnumLabel(numVal, enumMap, labelMap) {
	const key = enumMap[numVal];
	return (key && labelMap[key]) ?? key ?? String(numVal);
}

export function getEnumColor(numVal, enumMap, colorMap) {
	const key = enumMap[numVal];
	return (
		(key && colorMap[key]) ?? {
			color: theme.colors.muted,
			bg: theme.colors.border,
		}
	);
}

export function getTaskProjectLabel(task) {
	const projectName =
		task?.ProjectName ??
		task?.projectName ??
		task?.Project?.Name ??
		task?.Project?.ProjectName ??
		task?.project?.name ??
		task?.project?.projectName ??
		task?.ProjectTitle ??
		task?.projectTitle ??
		null;

	if (projectName) return projectName;
	return null;
}

export function getDoneStatusKey(projectTaskStatusEnum) {
	return Object.entries(projectTaskStatusEnum).find(
		([, v]) => v === 'DONE',
	)?.[0];
}

export function getCanceledStatusKey(projectTaskStatusEnum) {
	return Object.entries(projectTaskStatusEnum).find(
		([, v]) => v === 'CANCELED',
	)?.[0];
}

export function isTaskOverdue(task, projectTaskStatusEnum) {
	if (!task?.dueDate) {
		return false;
	}

	const today = new Date();
	today.setHours(0, 0, 0, 0);

	const dueDate = new Date(task.dueDate);
	dueDate.setHours(0, 0, 0, 0);

	const doneKey = getDoneStatusKey(projectTaskStatusEnum);
	const canceledKey = getCanceledStatusKey(projectTaskStatusEnum);
	const isDone =
		String(task.status) === String(doneKey) ||
		String(task.status) === String(canceledKey);

	return dueDate < today && !isDone;
}

export function applyFilter(tasks, filter, projectTaskStatusEnum) {
	const today = new Date();
	today.setHours(0, 0, 0, 0);

	switch (filter) {
		case 'today':
			return tasks.filter((task) => {
				if (!task.dueDate) return false;
				const dueDate = new Date(task.dueDate);
				dueDate.setHours(0, 0, 0, 0);
				return dueDate.getTime() === today.getTime();
			});
		case 'overdue':
			return tasks.filter((task) => isTaskOverdue(task, projectTaskStatusEnum));
		case 'done': {
			const doneKey = getDoneStatusKey(projectTaskStatusEnum);
			return tasks.filter((task) => String(task.status) === String(doneKey));
		}
		default:
			return tasks;
	}
}
