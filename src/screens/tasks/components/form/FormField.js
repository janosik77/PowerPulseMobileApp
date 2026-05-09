import React from 'react';
import { View, Text } from 'react-native';
import styles from '../../styles/taskFormStyles';

export default function FormField({ label, children }) {
	return (
		<View style={styles.formGroup}>
			<Text style={styles.fieldLabel}>{label}</Text>
			{children}
		</View>
	);
}
