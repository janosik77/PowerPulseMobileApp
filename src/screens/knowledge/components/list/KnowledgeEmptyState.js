import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/knowledgeBaseStyles';
import {
	getEmptyStateIcon,
	getEmptyStateText,
} from '../../utils/knowledgeBaseListHelpers';

export default function KnowledgeEmptyState({ loading, filterMode }) {
	if (loading) {
		return (
			<View style={styles.center}>
				<Text style={styles.loadingText}>Loading...</Text>
			</View>
		);
	}

	return (
		<View style={styles.center}>
			<Ionicons
				name={getEmptyStateIcon(filterMode)}
				size={48}
				color={theme.colors.muted}
			/>
			<Text style={styles.emptyText}>{getEmptyStateText(filterMode)}</Text>
		</View>
	);
}
