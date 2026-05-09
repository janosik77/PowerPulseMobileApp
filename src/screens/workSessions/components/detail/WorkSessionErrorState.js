import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/workSessionDetailStyles';

export default function WorkSessionErrorState({ error, onBack }) {
	return (
		<View style={styles.center}>
			<Ionicons
				name='alert-circle-outline'
				size={40}
				color={theme.colors.danger}
			/>
			<Text style={styles.errorText}>{error ?? 'Session not found'}</Text>
			<TouchableOpacity style={styles.backBtn} onPress={onBack}>
				<Text style={styles.backBtnText}>Back</Text>
			</TouchableOpacity>
		</View>
	);
}
