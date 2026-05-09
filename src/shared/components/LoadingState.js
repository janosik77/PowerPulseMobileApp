import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import theme from '../../theme';

export default function LoadingState({ message = 'Ładowanie...' }) {
	return (
		<View style={styles.container}>
			<ActivityIndicator size='large' color={theme.colors.accent} />
			<Text style={styles.text}>{message}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: theme.colors.background,
		paddingVertical: theme.spacing.xxl,
	},
	text: {
		...theme.typography.body,
		color: theme.colors.textSecondary,
		marginTop: theme.spacing.md,
	},
});
