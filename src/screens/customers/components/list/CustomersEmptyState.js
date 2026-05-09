import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/customersScreenStyles';

export default function CustomersEmptyState() {
	return (
		<View style={styles.center}>
			<Ionicons name='people-outline' size={48} color={theme.colors.muted} />
			<Text style={styles.emptyText}>No customers</Text>
		</View>
	);
}
