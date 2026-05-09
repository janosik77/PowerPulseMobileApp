import { useCallback, useEffect, useState } from 'react';
import { Alert, Pressable } from 'react-native';
import { useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import {
	deleteProjectTaskAPI,
	fetchTaskByIdAPI,
	patchMyTaskStatusAPI,
} from '../../../services/taskService';
import { isAdminUser } from '../utils/taskDetailsHelpers';

export function useTaskDetails(route, navigation) {
	const { taskId } = route.params ?? {};
	const { user } = useSelector((state) => state.auth);
	const isAdmin = isAdminUser(user);

	const [task, setTask] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [dropdownOpen, setDropdownOpen] = useState(false);
	const [saving, setSaving] = useState(false);

	const load = useCallback(() => {
		setLoading(true);
		setError(null);
		fetchTaskByIdAPI(taskId)
			.then((data) => setTask(data))
			.catch((e) => setError(e.message))
			.finally(() => setLoading(false));
	}, [taskId]);

	useFocusEffect(
		useCallback(() => {
			load();
		}, [load]),
	);

	const handleStatusSelect = useCallback(
		async (numKey) => {
			if (!task || numKey === task.status || saving) return;
			setDropdownOpen(false);
			setSaving(true);
			try {
				await patchMyTaskStatusAPI(task.id, numKey);
				setTask((prev) => ({ ...prev, status: numKey }));
			} catch (e) {
				Alert.alert('Error', e.message);
			} finally {
				setSaving(false);
			}
		},
		[task, saving],
	);

	const handleDeleteTask = useCallback(() => {
		Alert.alert('Usuń zadanie', 'Czy na pewno chcesz usunąć to zadanie?', [
			{ text: 'Cancel', style: 'cancel' },
			{
				text: 'Usuń',
				style: 'destructive',
				onPress: async () => {
					try {
						await deleteProjectTaskAPI(task.id);
						navigation.goBack();
					} catch (e) {
						Alert.alert('Błąd', e.message ?? 'Nie udało się usunąć zadania.');
					}
				},
			},
		]);
	}, [navigation, task?.id]);

	useEffect(() => {
		navigation.setOptions({
			title: task?.title ?? 'Task',
			headerLeft: () => (
				<Pressable
					onPress={() => navigation.goBack()}
					style={{ paddingRight: 12, paddingVertical: 4 }}
					hitSlop={8}
				>
					<Ionicons name='arrow-back' size={24} color={theme.colors.text} />
				</Pressable>
			),
		});
	}, [task?.title, navigation]);

	return {
		isAdmin,
		task,
		loading,
		error,
		dropdownOpen,
		setDropdownOpen,
		saving,
		load,
		handleStatusSelect,
		handleDeleteTask,
	};
}
