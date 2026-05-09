import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/workSessionsScreenStyles';

export default function WorkSessionsErrorState({ error, onRetry }) {
	return (
		<View style={styles.center}>
			<Ionicons
				name='alert-circle-outline'
				size={40}
				color={theme.colors.danger}
			/>
			<Text style={styles.errorText}>{error}</Text>
			<TouchableOpacity style={styles.retryBtn} onPress={onRetry}>
				<Text style={styles.retryText}>Try again</Text>
			</TouchableOpacity>
		</View>
	);
}
