import { useEffect, useMemo, useState, useCallback } from 'react';
import { Alert } from 'react-native';
import { useSelector } from 'react-redux';
import {
	createProjectTaskAPI,
	updateProjectTaskAPI,
} from '../../../services/taskService';
import { fetchEmployeeSelectOptionsAPI } from '../../../services/employeeService';
import { fetchProjectSelectOptionsAPI } from '../../../services/projectService';
import {
	getInitialTaskFormValues,
	getLabelByValue,
	getEmployeeLabel,
	getProjectLabel,
	shouldShowProjectPicker,
	getResolvedProjectId,
} from '../utils/taskFormHelpers';
import { validateTaskForm } from '../utils/taskFormValidation';
import { mapTaskFormToPayload } from '../utils/taskFormMapper';
import { TASK_STATUSES } from '../constants/taskStatusOptions';
import { TASK_PRIORITIES } from '../constants/taskPriorityOptions';

export function useTaskForm(route, navigation) {
	const {
		mode = 'create',
		task: initialTask = null,
		projectId: paramProjectId,
		lockEmployee = false,
		preAssignedEmployeeId = null,
	} = route.params ?? {};
	const isEdit = mode === 'edit';
	const { user } = useSelector((state) => state.auth);
	const employeeId = user?.employeeId ?? user?.id ?? user?.userId;

	const [values, setValues] = useState(() =>
		getInitialTaskFormValues({
			task: initialTask,
			projectId: paramProjectId,
			lockEmployee,
			preAssignedEmployeeId,
			employeeId,
		}),
	);
	const [employees, setEmployees] = useState([]);
	const [projects, setProjects] = useState([]);
	const [submitting, setSubmitting] = useState(false);
	const [loadingOptions, setLoadingOptions] = useState(true);

	const setField = useCallback((field, value) => {
		setValues((prev) => ({ ...prev, [field]: value }));
	}, []);

	useEffect(() => {
		Promise.all([
			fetchEmployeeSelectOptionsAPI().catch(() => []),
			!paramProjectId
				? fetchProjectSelectOptionsAPI().catch(() => [])
				: Promise.resolve([]),
		])
			.then(([emps, projs]) => {
				setEmployees(emps);
				if (projs.length) {
					setProjects(projs);
				}
			})
			.finally(() => setLoadingOptions(false));
	}, [paramProjectId]);

	const statusLabel = useMemo(
		() => getLabelByValue(TASK_STATUSES, values.status),
		[values.status],
	);
	const priorityLabel = useMemo(
		() => getLabelByValue(TASK_PRIORITIES, values.priority),
		[values.priority],
	);
	const employeeLabel = useMemo(
		() => getEmployeeLabel(values, employees),
		[employees, values],
	);
	const projectLabel = useMemo(
		() => getProjectLabel(values, projects),
		[projects, values],
	);
	const needsProjectPicker = useMemo(
		() => shouldShowProjectPicker(paramProjectId, isEdit),
		[paramProjectId, isEdit],
	);

	const handleSubmit = useCallback(async () => {
		const validationError = validateTaskForm(values, {
			paramProjectId,
			task: initialTask,
		});
		if (validationError) {
			Alert.alert('Validation', validationError);
			return;
		}

		const resolvedProjectId = getResolvedProjectId(
			values,
			paramProjectId,
			initialTask,
		);
		const payload = mapTaskFormToPayload(values, { resolvedProjectId });

		setSubmitting(true);
		try {
			if (isEdit && initialTask) {
				await updateProjectTaskAPI(initialTask.id, payload);
			} else {
				await createProjectTaskAPI(resolvedProjectId, payload, employeeId);
			}
			navigation.goBack();
		} catch (e) {
			Alert.alert('Error', e.message);
		} finally {
			setSubmitting(false);
		}
	}, [employeeId, initialTask, isEdit, navigation, paramProjectId, values]);

	return {
		mode,
		isEdit,
		user,
		employeeId,
		values,
		setField,
		employees,
		projects,
		loadingOptions,
		submitting,
		statusLabel,
		priorityLabel,
		employeeLabel,
		projectLabel,
		needsProjectPicker,
		handleSubmit,
		initialTask,
		paramProjectId,
		lockEmployee,
		preAssignedEmployeeId,
	};
}
