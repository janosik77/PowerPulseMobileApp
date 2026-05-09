import theme from '../../../theme';
import {
	PROJECT_TASK_STATUS_LABELS,
	TASK_PRIORITY_LABELS,
} from '../../../shared/utils/enums';

export function getEnumMeta(numericValue, enumMap, colorMap) {
	const key = enumMap[numericValue];
	const label =
		PROJECT_TASK_STATUS_LABELS[key] ??
		TASK_PRIORITY_LABELS[key] ??
		key ??
		String(numericValue);
	const { color = theme.colors.muted, bg = theme.colors.border } =
		colorMap[key] ?? {};
	return { key, label, color, bg };
}

export function isAdminUser(user) {
	return (
		user?.roleId === 1 ||
		user?.role?.toUpperCase() === 'ADMIN' ||
		user?.roleName?.toUpperCase() === 'ADMIN'
	);
}

export function getAssignedEmployeeName(task) {
	return (
		task?.assignedEmployeeName ??
		(task?.assignedEmployee
			? `${task.assignedEmployee.firstName ?? ''} ${task.assignedEmployee.lastName ?? ''}`.trim()
			: null)
	);
}

export function getTaskProjectLabel(task) {
	return (
		task?.ProjectName ??
		task?.projectName ??
		task?.Project?.Name ??
		task?.Project?.ProjectName ??
		task?.project?.name ??
		task?.project?.projectName ??
		task?.ProjectTitle ??
		task?.projectTitle ??
		null
	);
}

export function getTaskDueDateMeta(task, statusKey) {
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	const rawDueDate = task?.dueDate ?? task?.dueAt ?? null;
	const parsedDueDate = rawDueDate ? new Date(rawDueDate) : null;
	const dueDate =
		parsedDueDate && !Number.isNaN(parsedDueDate.getTime())
			? parsedDueDate
			: null;
	if (dueDate) {
		dueDate.setHours(0, 0, 0, 0);
	}
	const isOverdue =
		dueDate &&
		dueDate < today &&
		statusKey !== 'DONE' &&
		statusKey !== 'CANCELED';
	const dueDateStr = dueDate
		? dueDate.toLocaleDateString('pl-PL', {
				day: '2-digit',
				month: 'short',
				year: 'numeric',
			})
		: null;

	return { dueDate, dueDateStr, isOverdue };
}
