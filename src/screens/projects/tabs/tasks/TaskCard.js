import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import {
	PROJECT_TASK_STATUS,
	PROJECT_TASK_STATUS_LABELS,
	PROJECT_TASK_STATUS_COLORS,
	TASK_PRIORITY,
	TASK_PRIORITY_LABELS,
	TASK_PRIORITY_COLORS,
	getEnumLabel,
	getEnumColor,
} from '../../../../shared/utils/enums';
import { isAdmin } from '../../utils/projectDetailsHelpers';
import styles from '../../styles/projectDetailStyles';

export default function TaskCard({
	task,
	user,
	navigation,
	projectId,
	onStatusChange,
	onDelete,
}) {
	const dueDateValue = task?.dueDate ?? task?.dueAt ?? null;
	const dueDateLabel = dueDateValue
		? new Date(dueDateValue).toLocaleDateString('en-GB')
		: null;

	const statusLabel = getEnumLabel(
		task.status,
		PROJECT_TASK_STATUS,
		PROJECT_TASK_STATUS_LABELS,
	);
	const { color: sColor, bg: sBg } = getEnumColor(
		task.status,
		PROJECT_TASK_STATUS,
		PROJECT_TASK_STATUS_COLORS,
	);
	const priorityLabel =
		task.priority != null
			? getEnumLabel(task.priority, TASK_PRIORITY, TASK_PRIORITY_LABELS)
			: null;
	const { color: pColor, bg: pBg } =
		task.priority != null
			? getEnumColor(task.priority, TASK_PRIORITY, TASK_PRIORITY_COLORS)
			: { color: null, bg: null };
	const assignedName =
		task.assignedToEmployeeName || task.assignedEmployeeName || null;

	return (
		<View style={styles.taskCard}>
			<View style={styles.taskCardHeader}>
				<View style={styles.taskBadgeRow}>
					<View style={[styles.taskBadge, { backgroundColor: sBg }]}>
						<Text style={[styles.taskBadgeText, { color: sColor }]}>
							{statusLabel}
						</Text>
					</View>
					{priorityLabel && (
						<View style={[styles.taskBadge, { backgroundColor: pBg }]}>
							<Text style={[styles.taskBadgeText, { color: pColor }]}>
								{priorityLabel}
							</Text>
						</View>
					)}
				</View>
				{isAdmin(user) && (
					<View style={styles.taskIconActions}>
						<TouchableOpacity
							style={styles.taskIconBtn}
							onPress={() =>
								navigation.navigate('TaskForm', {
									mode: 'edit',
									task,
									projectId: task.projectId ?? projectId,
								})
							}
							activeOpacity={0.7}
						>
							<Ionicons
								name='create-outline'
								size={16}
								color={theme.colors.muted}
							/>
						</TouchableOpacity>
						<TouchableOpacity
							style={styles.taskIconBtn}
							onPress={() => onDelete?.(task.id)}
							activeOpacity={0.7}
						>
							<Ionicons
								name='trash-outline'
								size={16}
								color={theme.colors.danger}
							/>
						</TouchableOpacity>
					</View>
				)}
			</View>
			<Text style={styles.taskTitle}>{task.title}</Text>
			{!!task.description && (
				<Text style={styles.taskDesc} numberOfLines={3}>
					{task.description}
				</Text>
			)}
			<View style={styles.taskFooter}>
				{assignedName && (
					<View style={styles.taskFooterItem}>
						<Ionicons
							name='person-outline'
							size={12}
							color={theme.colors.muted}
						/>
						<Text style={styles.taskFooterText}>{assignedName}</Text>
					</View>
				)}
				{dueDateLabel && (
					<View style={styles.taskFooterItem}>
						<Ionicons
							name='calendar-outline'
							size={12}
							color={theme.colors.muted}
						/>
						<Text style={styles.taskFooterText}>{dueDateLabel}</Text>
					</View>
				)}
			</View>
		</View>
	);
}
