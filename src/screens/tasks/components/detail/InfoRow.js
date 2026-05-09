import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/taskDetailStyles';

export default function InfoRow({ icon, label, value, valueColor }) {
	if (value == null || value === '') return null;
	return (
		<View style={styles.infoRow}>
			<View style={styles.infoIcon}>
				<Ionicons name={icon} size={16} color={theme.colors.muted} />
			</View>
			<Text style={styles.infoLabel}>{label}</Text>
			<Text
				style={[styles.infoValue, valueColor ? { color: valueColor } : null]}
			>
				{value}
			</Text>
		</View>
	);
}
