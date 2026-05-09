import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import styles from '../styles/dashboardStyles';

export default function DashboardHeader({ greeting, displayName }) {
	return (
		<View style={styles.header}>
			<View>
				<Text style={styles.greeting}>{greeting},</Text>
				<Text style={styles.userName}>{displayName}</Text>
			</View>
			<View style={styles.headerBadge}>
				<Ionicons name='flash' size={18} color={theme.colors.accent} />
			</View>
		</View>
	);
}
