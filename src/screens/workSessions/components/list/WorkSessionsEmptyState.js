import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/workSessionsScreenStyles';

export default function WorkSessionsEmptyState({ loading }) {
	if (loading) {
		return (
			<View style={styles.center}>
				<Text style={styles.loadingText}>Loading...</Text>
			</View>
		);
	}

	return (
		<View style={styles.center}>
			<Ionicons name='time-outline' size={48} color={theme.colors.muted} />
			<Text style={styles.emptyText}>No work sessions</Text>
		</View>
	);
}
