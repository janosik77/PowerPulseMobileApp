import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import styles from '../styles/dashboardStyles';

export default function NoSessionCard({ onStartPress }) {
	return (
		<View style={styles.sessionCard}>
			<View style={styles.noSessionIcon}>
				<Ionicons
					name='pause-circle-outline'
					size={40}
					color={theme.colors.muted}
				/>
			</View>
			<Text style={styles.noSessionTitle}>No Active Session</Text>
			<Text style={styles.noSessionSubtitle}>
				Select a project and start tracking your time
			</Text>
			<TouchableOpacity
				style={styles.startBtn}
				onPress={onStartPress}
				activeOpacity={0.8}
			>
				<Ionicons name='play-circle-outline' size={18} color='#fff' />
				<Text style={styles.startBtnText}>Select Project</Text>
			</TouchableOpacity>
		</View>
	);
}
