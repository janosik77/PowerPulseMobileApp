import React from 'react';
import { View, Text } from 'react-native';
import styles from '../../styles/taskDetailStyles';

export default function TaskDescriptionCard({ task }) {
	if (!task?.description) {
		return null;
	}

	return (
		<View style={styles.card}>
			<Text style={styles.sectionLabel}>Opis</Text>
			<Text style={styles.descText}>{task.description}</Text>
		</View>
	);
}
