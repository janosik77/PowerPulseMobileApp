import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/myTasksStyles';

export default function MyTasksErrorBox({ error }) {
	return (
		<View style={styles.errorBox}>
			<Ionicons
				name='alert-circle-outline'
				size={16}
				color={theme.colors.danger}
			/>
			<Text style={styles.errorText}>{error}</Text>
		</View>
	);
}
