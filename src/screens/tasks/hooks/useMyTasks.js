import { useState, useCallback, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import { fetchMyTasksAPI } from '../../../services/taskService';
import { PROJECT_TASK_STATUS } from '../../../shared/utils/enums';
import { applyFilter } from '../utils/myTasksHelpers';

export function useMyTasks(navigation) {
	const { user } = useSelector((state) => state.auth);
	const employeeId = user?.employeeId ?? user?.id ?? user?.userId;

	const [tasks, setTasks] = useState([]);
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);
	const [error, setError] = useState(null);
	const [activeFilter, setActiveFilter] = useState('all');

	const load = useCallback(
		async (isRefresh = false) => {
			if (!user) {
				setLoading(false);
				return;
			}
			if (isRefresh) {
				setRefreshing(true);
			} else {
				setLoading(true);
			}
			setError(null);
			try {
				const data = await fetchMyTasksAPI();
				setTasks(Array.isArray(data) ? data : []);
			} catch (e) {
				setError(e.message);
			} finally {
				setLoading(false);
				setRefreshing(false);
			}
		},
		[user],
	);

	useFocusEffect(
		useCallback(() => {
			load();
		}, [load]),
	);

	const handleRefresh = useCallback(() => {
		load(true);
	}, [load]);

	const handleOpenTaskDetail = useCallback(
		(task) => {
			navigation.navigate('TaskDetail', { taskId: task.id });
		},
		[navigation],
	);

	const handleCreateTask = useCallback(() => {
		navigation.navigate('TaskForm', {
			mode: 'create',
			lockEmployee: true,
			preAssignedEmployeeId: employeeId,
		});
	}, [employeeId, navigation]);

	const filteredTasks = useMemo(
		() => applyFilter(tasks, activeFilter, PROJECT_TASK_STATUS),
		[tasks, activeFilter],
	);

	return {
		user,
		employeeId,
		tasks,
		loading,
		refreshing,
		error,
		activeFilter,
		setActiveFilter,
		filteredTasks,
		load,
		handleRefresh,
		handleOpenTaskDetail,
		handleCreateTask,
	};
}
