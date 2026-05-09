import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/workSessionDetailStyles';

export default function InfoRow({ icon, label, value, valueColor }) {
	return (
		<View style={styles.infoRow}>
			<View style={styles.infoIconCol}>
				<Ionicons name={icon} size={16} color={theme.colors.accent} />
			</View>
			<View style={styles.infoTextCol}>
				<Text style={styles.infoLabel}>{label}</Text>
				<Text style={[styles.infoValue, valueColor && { color: valueColor }]}>
					{value ?? '—'}
				</Text>
			</View>
		</View>
	);
}
