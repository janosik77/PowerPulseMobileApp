import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import theme from '../../theme';

export default function ErrorState({
	message = 'An error occurred.',
	onRetry,
	style,
}) {
	return (
		<View style={[styles.container, style]}>
			<Text style={styles.icon}>⚠️</Text>
			<Text style={styles.message}>{message}</Text>
			{onRetry ? (
				<TouchableOpacity
					onPress={onRetry}
					style={styles.retryBtn}
					activeOpacity={0.8}
				>
					<Text style={styles.retryText}>Try again</Text>
				</TouchableOpacity>
			) : null}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		paddingVertical: theme.spacing.xxl,
		paddingHorizontal: theme.spacing.xl,
	},
	icon: { fontSize: 40, marginBottom: theme.spacing.md },
	message: {
		...theme.typography.body,
		color: theme.colors.danger,
		textAlign: 'center',
		marginBottom: theme.spacing.lg,
	},
	retryBtn: {
		paddingHorizontal: theme.spacing.xl,
		paddingVertical: theme.spacing.md,
		backgroundColor: theme.colors.accent,
		borderRadius: theme.radius.md,
	},
	retryText: {
		...theme.typography.button,
		color: theme.colors.text,
	},
});
