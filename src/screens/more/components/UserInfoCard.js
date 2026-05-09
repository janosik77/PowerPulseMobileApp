import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import styles from '../styles/moreScreenStyles';

export default function UserInfoCard({ user, userDisplayName }) {
	return (
		<View style={styles.userCard}>
			<Ionicons
				name='person-circle-outline'
				size={20}
				color={theme.colors.accent}
			/>
			<Text style={styles.userCardName}>{userDisplayName}</Text>
			{user?.role && (
				<View style={styles.roleBadge}>
					<Text style={styles.roleText}>{user.role}</Text>
				</View>
			)}
		</View>
	);
}
