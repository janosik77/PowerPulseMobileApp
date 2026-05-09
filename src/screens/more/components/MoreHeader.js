import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/moreScreenStyles';

export default function MoreHeader({ userInitials }) {
	return (
		<View style={styles.header}>
			<View>
				<Text style={styles.headerTitle}>More</Text>
				<Text style={styles.headerSubtitle}>PowerPulse</Text>
			</View>
			<View style={styles.avatar}>
				<Text style={styles.avatarText}>{userInitials}</Text>
			</View>
		</View>
	);
}
