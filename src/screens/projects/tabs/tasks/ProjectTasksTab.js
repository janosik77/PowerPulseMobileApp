import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/projectDetailStyles';
import { isAdmin } from '../../utils/projectDetailsHelpers';
import EmptyTabState from '../../components/EmptyTabState';
import TaskCard from './TaskCard';

export default function ProjectTasksTab({
	tasks,
	user,
	navigation,
	projectId,
	onStatusChange,
	onDeleteTask,
}) {
	const list = tasks ?? [];
	return (
		<View style={styles.taskList}>
			<View style={styles.taskSectionHeader}>
				<Text style={styles.taskSectionTitle}>
					Tasks{list.length > 0 ? ` (${list.length})` : ''}
				</Text>
				{isAdmin(user) && (
					<TouchableOpacity
						style={styles.taskAddBtn}
						onPress={() =>
							navigation.navigate('TaskForm', { mode: 'create', projectId })
						}
						activeOpacity={0.75}
					>
						<Ionicons name='add' size={16} color={theme.colors.accent} />
						<Text style={styles.taskAddBtnText}>Add task</Text>
					</TouchableOpacity>
				)}
			</View>
			{list.length === 0 ? (
				<EmptyTabState
					icon='checkbox-outline'
					text='Brak zadań w tym projekcie.'
				/>
			) : (
				list.map((task) => (
					<TaskCard
						key={task.id}
						task={task}
						user={user}
						navigation={navigation}
						projectId={projectId}
						onStatusChange={onStatusChange}
						onDelete={onDeleteTask}
					/>
				))
			)}
		</View>
	);
}
