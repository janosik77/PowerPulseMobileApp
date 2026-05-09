import React from 'react';
import { View, Text } from 'react-native';
import styles from '../../styles/taskDetailStyles';

export default function TaskBadges({ status, priority }) {
	return (
		<View style={styles.badgeRow}>
			<View style={[styles.badge, { backgroundColor: status.bg }]}>
				<Text style={[styles.badgeText, { color: status.color }]}>
					{status.label}
				</Text>
			</View>
			{priority && (
				<View style={[styles.badge, { backgroundColor: priority.bg }]}>
					<Text style={[styles.badgeText, { color: priority.color }]}>
						{priority.label}
					</Text>
				</View>
			)}
		</View>
	);
}
