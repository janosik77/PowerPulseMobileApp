import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import theme from '../../theme';
import {
	PROJECT_TASK_STATUS,
	PROJECT_TASK_STATUS_COLORS,
	TASK_PRIORITY,
	TASK_PRIORITY_COLORS,
} from '../../shared/utils/enums';
import { useTaskDetails } from './hooks/useTaskDetails';
import {
	getAssignedEmployeeName,
	getEnumMeta,
	getTaskProjectLabel,
	getTaskDueDateMeta,
} from './utils/taskDetailsHelpers';
import TaskBadges from './components/detail/TaskBadges';
import TaskDescriptionCard from './components/detail/TaskDescriptionCard';
import TaskDetailsCard from './components/detail/TaskDetailsCard';
import TaskStatusCard from './components/detail/TaskStatusCard';
import TaskAdminBar from './components/detail/TaskAdminBar';
import TaskErrorState from './components/detail/TaskErrorState';
import styles from './styles/taskDetailStyles';

export default function TaskDetailScreen({ route, navigation }) {
	const {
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
	} = useTaskDetails(route, navigation);

	if (loading) {
		return (
			<View style={styles.center}>
				<ActivityIndicator size='large' color={theme.colors.primary} />
			</View>
		);
	}

	if (error) {
		return <TaskErrorState error={error} onRetry={load} />;
	}

	if (!task) return null;

	const status = getEnumMeta(
		task.status,
		PROJECT_TASK_STATUS,
		PROJECT_TASK_STATUS_COLORS,
	);
	const priority =
		task.priority != null
			? getEnumMeta(task.priority, TASK_PRIORITY, TASK_PRIORITY_COLORS)
			: null;
	const assignedName = getAssignedEmployeeName(task);
	const projectLabel = getTaskProjectLabel(task);
	const { dueDateStr, isOverdue } = getTaskDueDateMeta(task, status.key);

	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.content}
				keyboardShouldPersistTaps='handled'
			>
				<TaskBadges status={status} priority={priority} />

				<TaskDescriptionCard task={task} />

				<TaskDetailsCard
					task={task}
					projectLabel={projectLabel}
					assignedName={assignedName}
					dueDateStr={dueDateStr}
					isOverdue={isOverdue}
				/>

				<TaskStatusCard
					task={task}
					status={status}
					saving={saving}
					dropdownOpen={dropdownOpen}
					setDropdownOpen={setDropdownOpen}
					onStatusSelect={handleStatusSelect}
				/>
			</ScrollView>

			{isAdmin && (
				<TaskAdminBar
					task={task}
					navigation={navigation}
					onDelete={handleDeleteTask}
				/>
			)}
		</SafeAreaView>
	);
}
