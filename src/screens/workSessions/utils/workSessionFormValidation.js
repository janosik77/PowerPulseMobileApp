import { parseToISO } from './workSessionFormHelpers';

export function validateWorkSessionForm(values) {
	if (!values.project) {
		return 'Select a project.';
	}
	if (!values.employee?.id) {
		return 'Employee data missing.';
	}

	const parsedStart = parseToISO(values.startedAt);
	if (!parsedStart) {
		return 'Nieprawidłowa data/godzina rozpoczęcia. Użyj formatu DD.MM.RRRR HH:MM, np. 09.05.2026 07:11.';
	}

	const parsedEnd = values.endedAt ? parseToISO(values.endedAt) : null;
	if (values.endedAt && !parsedEnd) {
		return 'Nieprawidłowa data/godzina zakończenia. Użyj formatu DD.MM.RRRR HH:MM, np. 09.05.2026 10:36.';
	}

	if (
		parsedEnd &&
		new Date(parsedEnd).getTime() < new Date(parsedStart).getTime()
	) {
		return 'Data zakończenia nie może być wcześniejsza niż data rozpoczęcia.';
	}

	return null;
}
