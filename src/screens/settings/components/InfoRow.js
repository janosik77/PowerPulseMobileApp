import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import styles from '../styles/settingsScreenStyles';

export default function InfoRow({ icon, label, value }) {
	return (
		<View style={styles.infoRow}>
			<Ionicons name={icon} size={16} color={theme.colors.accent} />
			<View style={styles.infoText}>
				<Text style={styles.infoLabel}>{label}</Text>
				<Text style={styles.infoValue} numberOfLines={1}>
					{value ?? '—'}
				</Text>
			</View>
		</View>
	);
}
