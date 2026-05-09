import React from 'react';
import { View, Text } from 'react-native';
import styles from '../../styles/employeeFormStyles';

export default function Field({ label, required, children }) {
	return (
		<View style={styles.field}>
			<Text style={styles.label}>
				{label}
				{required && <Text style={styles.required}> *</Text>}
			</Text>
			{children}
		</View>
	);
}
