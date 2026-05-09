import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/loginScreenStyles';

export default function LoginErrorBanner({ error, onPress }) {
	if (!error) return null;

	return (
		<TouchableOpacity
			style={styles.errorBanner}
			onPress={onPress}
			activeOpacity={0.8}
		>
			<Ionicons
				name='alert-circle-outline'
				size={16}
				color={theme.colors.danger}
			/>
			<Text style={styles.errorText}>{error}</Text>
		</TouchableOpacity>
	);
}
