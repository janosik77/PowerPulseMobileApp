import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/projectDetailStyles';

export default function InfoRow({ label, value, multiline }) {
	if (!value) return null;
	return (
		<View style={styles.infoRow2}>
			<Text style={styles.infoRow2Label}>{label}</Text>
			<Text
				style={[
					styles.infoRow2Value,
					multiline && styles.infoRow2ValueMultiline,
				]}
			>
				{value}
			</Text>
		</View>
	);
}
