import React from 'react';
import { View, Text } from 'react-native';
import theme from '../../../../theme';
import InfoRow from './InfoRow';
import styles from '../../styles/taskDetailStyles';

export default function TaskDetailsCard({
	task,
	projectLabel,
	assignedName,
	dueDateStr,
	isOverdue,
}) {
	return (
		<View style={styles.card}>
			<Text style={styles.sectionLabel}>Details</Text>
			<InfoRow icon='folder-outline' label='Project' value={projectLabel} />
			<InfoRow icon='person-outline' label='Assigned' value={assignedName} />
			<InfoRow
				icon='calendar-outline'
				label='Due date'
				value={dueDateStr}
				valueColor={isOverdue ? theme.colors.danger : undefined}
			/>
			<InfoRow
				icon='time-outline'
				label='Estimated time'
				value={task.estimatedHours != null ? `${task.estimatedHours} h` : null}
			/>
		</View>
	);
}
