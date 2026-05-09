import { parseToISO } from './workSessionFormHelpers';

export function mapWorkSessionFormToPayload(values) {
	const parsedStart = parseToISO(values.startedAt);
	const parsedEnd = values.endedAt ? parseToISO(values.endedAt) : null;

	return {
		projectId: values.project.id,
		employeeId: values.employee.id,
		startedAt: parsedStart,
		...(parsedEnd ? { endedAt: parsedEnd } : {}),
		...(values.note.trim() ? { note: values.note.trim() } : {}),
	};
}
