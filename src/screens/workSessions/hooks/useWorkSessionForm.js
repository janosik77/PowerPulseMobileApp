import { useCallback, useEffect, useState } from 'react';
import { useRoute } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import {
	createWorkSessionAPI,
	updateWorkSessionAPI,
} from '../../../services/workSessionService';
import { fetchProjectSelectOptionsAPI } from '../../../services/projectService';
import { fetchEmployeesAPI } from '../../../services/employeeService';
import {
	getInitialEmployee,
	mapEmployeesToPickerItems,
	toLocalInput,
} from '../utils/workSessionFormHelpers';
import { validateWorkSessionForm } from '../utils/workSessionFormValidation';
import { mapWorkSessionFormToPayload } from '../utils/workSessionFormMapper';

function getInitialValuesForMode({ mode, user, session }) {
	if (mode !== 'edit' || !session) {
		return {
			project: null,
			employee: getInitialEmployee(user),
			startedAt: toLocalInput(new Date()),
			endedAt: '',
			note: '',
			projectPickerOpen: false,
			employeePickerOpen: false,
		};
	}

	return {
		project: {
			id: session.projectId,
			name:
				session.projectName ??
				session.project?.name ??
				`Project #${session.projectId}`,
		},
		employee: {
			id: session.employeeId,
			name:
				session.employeeName ??
				session.employee?.fullName ??
				`Employee #${session.employeeId}`,
		},
		startedAt: toLocalInput(session.startedAt),
		endedAt: toLocalInput(session.endedAt),
		note: session.note ?? '',
		projectPickerOpen: false,
		employeePickerOpen: false,
	};
}

export default function useWorkSessionForm({ navigation }) {
	const route = useRoute();
	const { mode = 'create', session: initialSession = null } =
		route.params ?? {};
	const isEdit = mode === 'edit';

	const { user } = useSelector((state) => state.auth);
	const isAdmin =
		user?.role === 'ADMIN' || user?.roleName === 'ADMIN' || user?.roleId === 1;

	const [values, setValues] = useState(() =>
		getInitialValuesForMode({ mode, user, session: initialSession }),
	);
	const [projects, setProjects] = useState([]);
	const [employees, setEmployees] = useState([]);
	const [loadingData, setLoadingData] = useState(true);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState(null);

	useEffect(() => {
		navigation.setOptions({
			title: isEdit ? 'Edit Session' : 'New Session',
		});
	}, [isEdit, navigation]);

	useEffect(() => {
		setValues(getInitialValuesForMode({ mode, user, session: initialSession }));
		setError(null);
	}, [mode, user, initialSession]);

	const setField = useCallback((field, value) => {
		setValues((prev) => ({ ...prev, [field]: value }));
	}, []);

	const loadData = useCallback(async () => {
		try {
			const projectsData = await fetchProjectSelectOptionsAPI();
			setProjects(projectsData || []);
			if (isAdmin) {
				const empData = await fetchEmployeesAPI();
				setEmployees(mapEmployeesToPickerItems(empData));
			}
		} catch {
			// Non-critical: keep pickers empty and continue.
		} finally {
			setLoadingData(false);
		}
	}, [isAdmin]);

	useEffect(() => {
		loadData();
	}, [loadData]);

	const handleSave = useCallback(async () => {
		const validationError = validateWorkSessionForm(values);
		if (validationError) {
			setError(validationError);
			return;
		}

		setError(null);
		setSaving(true);
		try {
			const payload = mapWorkSessionFormToPayload(values);
			if (isEdit && initialSession?.id) {
				await updateWorkSessionAPI(initialSession.id, {
					...payload,
					status: initialSession.status,
				});
			} else {
				await createWorkSessionAPI(payload);
			}
			navigation.goBack();
		} catch (e) {
			setError(e.message);
		} finally {
			setSaving(false);
		}
	}, [navigation, values, isEdit, initialSession]);

	const handleCancel = useCallback(() => {
		navigation.goBack();
	}, [navigation]);

	const handleSelectProject = useCallback(
		(project) => {
			setValues((prev) => ({ ...prev, project, projectPickerOpen: false }));
		},
		[setValues],
	);

	const handleSelectEmployee = useCallback(
		(employee) => {
			setValues((prev) => ({ ...prev, employee, employeePickerOpen: false }));
		},
		[setValues],
	);

	return {
		user,
		isEdit,
		isAdmin,
		values,
		setField,
		projects,
		employees,
		loadingData,
		saving,
		error,
		setError,
		loadData,
		handleSave,
		handleCancel,
		handleSelectProject,
		handleSelectEmployee,
	};
}
