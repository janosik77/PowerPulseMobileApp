import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import styles from '../styles/dashboardStyles';
import TaskPreviewRow from './TaskPreviewRow';

export default function TasksPreviewSection({ tasks, onViewAll, onTaskPress }) {
	return (
		<View style={styles.section}>
			<View style={styles.sectionHeader}>
				<Text style={styles.sectionTitle}>My Tasks</Text>
				<TouchableOpacity onPress={onViewAll}>
					<Text style={styles.sectionAction}>View all</Text>
				</TouchableOpacity>
			</View>

			{tasks.length === 0 ? (
				<View style={styles.emptyTasks}>
					<Ionicons
						name='checkbox-outline'
						size={32}
						color={theme.colors.muted}
					/>
					<Text style={styles.emptyTasksText}>No assigned tasks</Text>
				</View>
			) : (
				tasks.map((task) => (
					<TaskPreviewRow
						key={task.id}
						task={task}
						onPress={() => onTaskPress(task)}
					/>
				))
			)}
		</View>
	);
}
