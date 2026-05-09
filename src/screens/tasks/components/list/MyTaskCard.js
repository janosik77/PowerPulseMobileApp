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
} from '../../../../shared/utils/enums';
import {
	getEnumLabel,
	getEnumColor,
	isTaskOverdue,
	getTaskProjectLabel,
} from '../../utils/myTasksHelpers';
import styles from '../../styles/myTasksStyles';

export default function MyTaskCard({ task, onPress }) {
	const statusLabel = getEnumLabel(
		task.status,
		PROJECT_TASK_STATUS,
		PROJECT_TASK_STATUS_LABELS,
	);
	const { color: statusColor, bg: statusBg } = getEnumColor(
		task.status,
		PROJECT_TASK_STATUS,
		PROJECT_TASK_STATUS_COLORS,
	);
	const priorityLabel =
		task.priority != null
			? getEnumLabel(task.priority, TASK_PRIORITY, TASK_PRIORITY_LABELS)
			: null;
	const { color: priorityColor, bg: priorityBg } =
		task.priority != null
			? getEnumColor(task.priority, TASK_PRIORITY, TASK_PRIORITY_COLORS)
			: { color: null, bg: null };

	const dueDate = task.dueDate ? new Date(task.dueDate) : null;
	if (dueDate) {
		dueDate.setHours(0, 0, 0, 0);
	}
	const overdue = isTaskOverdue(task, PROJECT_TASK_STATUS);
	const projectLabel = getTaskProjectLabel(task);

	return (
		<TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
			<View style={styles.badgeRow}>
				<View style={[styles.badge, { backgroundColor: statusBg }]}>
					<Text style={[styles.badgeText, { color: statusColor }]}>
						{statusLabel}
					</Text>
				</View>
				{priorityLabel && (
					<View style={[styles.badge, { backgroundColor: priorityBg }]}>
						<Text style={[styles.badgeText, { color: priorityColor }]}>
							{priorityLabel}
						</Text>
					</View>
				)}
			</View>

			<Text style={styles.cardTitle} numberOfLines={2}>
				{task.title}
			</Text>

			{!!task.description && (
				<Text style={styles.cardDesc} numberOfLines={1}>
					{task.description}
				</Text>
			)}

			<View style={styles.cardFooter}>
				{projectLabel && (
					<View style={styles.footerItem}>
						<Ionicons
							name='briefcase-outline'
							size={12}
							color={theme.colors.muted}
						/>
						<Text style={styles.footerText} numberOfLines={1}>
							{projectLabel}
						</Text>
					</View>
				)}
				{task.estimatedHours != null && (
					<View style={styles.footerItem}>
						<Ionicons
							name='time-outline'
							size={12}
							color={theme.colors.muted}
						/>
						<Text style={styles.footerText}>{task.estimatedHours} h</Text>
					</View>
				)}
				{dueDate && (
					<View style={styles.footerItem}>
						<Ionicons
							name='calendar-outline'
							size={12}
							color={overdue ? theme.colors.danger : theme.colors.muted}
						/>
						<Text
							style={[
								styles.footerText,
								overdue && { color: theme.colors.danger },
							]}
						>
							{dueDate.toLocaleDateString('pl-PL')}
						</Text>
					</View>
				)}
				<Ionicons
					name='chevron-forward'
					size={14}
					color={theme.colors.muted}
					style={styles.chevron}
				/>
			</View>
		</TouchableOpacity>
	);
}
