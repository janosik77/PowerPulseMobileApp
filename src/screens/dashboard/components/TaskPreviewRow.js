import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import styles from '../styles/dashboardStyles';
import { getTaskPriorityColor } from '../utils/dashboardHelpers';

export default function TaskPreviewRow({ task, onPress }) {
	const priorityColor = getTaskPriorityColor(task.priority);

	return (
		<TouchableOpacity
			style={styles.taskRow}
			onPress={onPress}
			activeOpacity={0.7}
		>
			<View
				style={[styles.taskPriorityDot, { backgroundColor: priorityColor }]}
			/>
			<View style={styles.taskInfo}>
				<Text style={styles.taskName} numberOfLines={1}>
					{task.name ?? task.title ?? 'Task'}
				</Text>
				{task.projectName && (
					<Text style={styles.taskProject} numberOfLines={1}>
						{task.projectName}
					</Text>
				)}
			</View>
			<Ionicons name='chevron-forward' size={14} color={theme.colors.muted} />
		</TouchableOpacity>
	);
}
