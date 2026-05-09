import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/employeesScreenStyles';

export default function EmployeesEmptyState({ loading }) {
	if (loading) {
		return (
			<View style={styles.center}>
				<Text style={styles.mutedText}>Loading...</Text>
			</View>
		);
	}

	return (
		<View style={styles.center}>
			<Ionicons name='people-outline' size={48} color={theme.colors.muted} />
			<Text style={styles.mutedText}>No employees found</Text>
		</View>
	);
}
