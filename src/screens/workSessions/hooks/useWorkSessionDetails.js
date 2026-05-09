import { useCallback, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import {
	fetchWorkSessionByIdAPI,
	updateWorkSessionAPI,
	deleteWorkSessionAPI,
} from '../../../services/workSessionService';
import { fetchProjectsAPI } from '../../../services/projectService';
import { fetchEmployeesAPI } from '../../../services/employeeService';
import {
	canEditSession,
	getInitialEditValues,
	isAdminUser,
} from '../utils/workSessionDetailsHelpers';
import { validateWorkSessionEdit } from '../utils/workSessionDetailsValidation';
import { mapWorkSessionEditToPayload } from '../utils/workSessionDetailsMapper';

export default function useWorkSessionDetails({ route, navigation }) {
	const { sessionId } = route.params ?? {};
	const { user } = useSelector((state) => state.auth);
	const isAdmin = isAdminUser(user);

	const [session, setSession] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [editOpen, setEditOpen] = useState(false);
	const [editValues, setEditValues] = useState(getInitialEditValues(null));
	const [projects, setProjects] = useState([]);
	const [employees, setEmployees] = useState([]);
	const [projectPickerOpen, setProjectPickerOpen] = useState(false);
	const [employeePickerOpen, setEmployeePickerOpen] = useState(false);
	const [loadingPickerData, setLoadingPickerData] = useState(false);
	const [saving, setSaving] = useState(false);
	const [deleting, setDeleting] = useState(false);

	const canEdit = useMemo(
		() => canEditSession(session, user, isAdmin),
		[session, user, isAdmin],
	);

	const setEditField = useCallback((field, value) => {
		setEditValues((prev) => ({ ...prev, [field]: value }));
	}, []);

	const load = useCallback(() => {
		if (!sessionId) {
			setLoading(false);
			return;
		}
		setLoading(true);
		setError(null);
		fetchWorkSessionByIdAPI(sessionId)
			.then((data) => {
				setSession(data);
				setEditValues(getInitialEditValues(data));
			})
			.catch((e) => setError(e.message))
			.finally(() => setLoading(false));
	}, [sessionId]);

	useFocusEffect(
		useCallback(() => {
			load();
		}, [load]),
	);

	const openEdit = useCallback(async () => {
		setEditOpen(true);
		if (projects.length > 0) return;
		setLoadingPickerData(true);
		try {
			const projData = await fetchProjectsAPI();
			setProjects(
				(projData || []).map((p) => ({
					id: p.id,
					name: p.name ?? `Project #${p.id}`,
					customerName: p.customerName ?? null,
				})),
			);
			if (isAdmin) {
				const emp = await fetchEmployeesAPI();
				setEmployees(
					(emp || []).map((e) => ({
						id: e.id ?? e.employeeId,
						name: e.fullName ?? e.name ?? `Employee #${e.id}`,
					})),
				);
			}
		} catch {
			// non-critical
		} finally {
			setLoadingPickerData(false);
		}
	}, [projects.length, isAdmin]);

	const closeEdit = useCallback(() => {
		setEditValues(getInitialEditValues(session));
		setEditOpen(false);
	}, [session]);

	const handleSave = useCallback(async () => {
		const validationError = validateWorkSessionEdit(editValues, { isAdmin });
		if (validationError) {
			Alert.alert('Error', validationError);
			return;
		}

		setSaving(true);
		try {
			const payload = mapWorkSessionEditToPayload(editValues, {
				isAdmin,
				session,
			});
			await updateWorkSessionAPI(session.id, payload);
			setSession((prev) => ({
				...prev,
				employeeId: payload.employeeId,
				employeeName: editValues.employeeName || prev.employeeName,
				projectId: payload.projectId,
				projectName: editValues.projectName || prev.projectName,
				startedAt: payload.startedAt,
				endedAt: payload.endedAt,
				note: payload.note,
			}));
			setEditOpen(false);
		} catch (e) {
			Alert.alert('Error', e.message);
		} finally {
			setSaving(false);
		}
	}, [editValues, isAdmin, session]);

	const handleDelete = useCallback(() => {
		if (!session) return;
		Alert.alert(
			'Delete Session',
			'Are you sure you want to delete this work session? This action cannot be undone.',
			[
				{ text: 'Cancel', style: 'cancel' },
				{
					text: 'Delete',
					style: 'destructive',
					onPress: async () => {
						setDeleting(true);
						try {
							await deleteWorkSessionAPI(session.id);
							navigation.goBack();
						} catch (e) {
							Alert.alert('Error', e.message);
							setDeleting(false);
						}
					},
				},
			],
		);
	}, [navigation, session]);

	const handleOpenEditScreen = useCallback(() => {
		if (!session) return;
		navigation.navigate('WorkSessionForm', {
			mode: 'edit',
			session,
		});
	}, [navigation, session]);

	const handleSelectProject = useCallback((item) => {
		setEditValues((prev) => ({
			...prev,
			projectId: item.id,
			projectName: item.name,
		}));
	}, []);

	const handleSelectEmployee = useCallback((item) => {
		setEditValues((prev) => ({
			...prev,
			employeeId: item.id,
			employeeName: item.name,
		}));
	}, []);

	return {
		sessionId,
		user,
		isAdmin,
		session,
		loading,
		error,
		canEdit,
		editOpen,
		editValues,
		setEditField,
		projects,
		employees,
		projectPickerOpen,
		employeePickerOpen,
		loadingPickerData,
		saving,
		deleting,
		load,
		openEdit,
		handleOpenEditScreen,
		closeEdit,
		handleSave,
		handleDelete,
		handleSelectProject,
		handleSelectEmployee,
		setProjectPickerOpen,
		setEmployeePickerOpen,
	};
}
