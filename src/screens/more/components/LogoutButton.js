import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import styles from '../styles/moreScreenStyles';

export default function LogoutButton({ onPress }) {
	return (
		<TouchableOpacity
			style={styles.logoutBtn}
			onPress={onPress}
			activeOpacity={0.7}
		>
			<Ionicons name='log-out-outline' size={20} color={theme.colors.danger} />
			<Text style={styles.logoutLabel}>Log Out</Text>
		</TouchableOpacity>
	);
}
