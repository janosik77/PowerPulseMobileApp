import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import styles from '../styles/settingsScreenStyles';

export default function SettingsUserCard({ user, displayName }) {
	return (
		<View style={styles.userCard}>
			<View style={styles.avatarWrapper}>
				<View style={styles.avatar}>
					<Ionicons name='person' size={28} color={theme.colors.accent} />
				</View>
			</View>
			<Text style={styles.userName}>{displayName}</Text>
			{user?.email && <Text style={styles.userEmail}>{user.email}</Text>}
			{user?.role && (
				<View style={styles.roleBadge}>
					<Text style={styles.roleText}>{user.role}</Text>
				</View>
			)}
		</View>
	);
}
