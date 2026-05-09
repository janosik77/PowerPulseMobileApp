import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/loginScreenStyles';

export default function LoginHeader() {
	return (
		<View style={styles.logoWrapper}>
			<View style={styles.logoIcon}>
				<Ionicons name='flash' size={36} color={theme.colors.accent} />
			</View>
			<Text style={styles.appName}>PowerPulse</Text>
			<Text style={styles.appSubtitle}>Sign in to continue</Text>
		</View>
	);
}
