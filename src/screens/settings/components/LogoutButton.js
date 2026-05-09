import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/settingsScreenStyles';

export default function LogoutButton({ onPress }) {
	return (
		<TouchableOpacity
			style={styles.logoutBtn}
			onPress={onPress}
			activeOpacity={0.8}
		>
			<Ionicons name='log-out-outline' size={18} color='#fff' />
			<Text style={styles.logoutText}>Log Out</Text>
		</TouchableOpacity>
	);
}
