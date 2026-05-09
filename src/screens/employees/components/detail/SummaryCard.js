import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/employeeDetailStyles';

export default function SummaryCard({ icon, label, value }) {
	return (
		<View style={styles.summaryCard}>
			<Ionicons
				name={icon}
				size={16}
				color={theme.colors.accent}
				style={styles.summaryIcon}
			/>
			<Text style={styles.summaryLabel}>{label}</Text>
			<Text style={styles.summaryValue}>{value || '—'}</Text>
		</View>
	);
}
