import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/myTasksStyles';

export default function MyTasksEmptyState({ activeFilter }) {
	return (
		<View style={styles.empty}>
			<Ionicons name='checkbox-outline' size={48} color={theme.colors.muted} />
			<Text style={styles.emptyTitle}>
				{activeFilter === 'all'
					? 'No assigned tasks'
					: 'No tasks in this category'}
			</Text>
		</View>
	);
}
