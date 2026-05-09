import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/vehicleDetailStyles';

export default function InfoRow({ icon, label, value, mono }) {
	if (value == null || value === '') return null;

	return (
		<View style={styles.infoRow}>
			<Ionicons
				name={icon}
				size={16}
				color={theme.colors.accent}
				style={styles.infoIcon}
			/>
			<View style={styles.infoContent}>
				<Text style={styles.infoLabel}>{label}</Text>
				<Text style={[styles.infoValue, mono && styles.monoText]}>{value}</Text>
			</View>
		</View>
	);
}
