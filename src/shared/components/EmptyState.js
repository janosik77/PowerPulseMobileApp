import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import theme from '../../theme';

export default function EmptyState({ icon = '📋', title, subtitle, style }) {
	return (
		<View style={[styles.container, style]}>
			<Text style={styles.icon}>{icon}</Text>
			{title ? <Text style={styles.title}>{title}</Text> : null}
			{subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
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
	icon: {
		fontSize: 48,
		marginBottom: theme.spacing.md,
	},
	title: {
		...theme.typography.h4,
		color: theme.colors.text,
		textAlign: 'center',
		marginBottom: theme.spacing.sm,
	},
	subtitle: {
		...theme.typography.body,
		color: theme.colors.textSecondary,
		textAlign: 'center',
		lineHeight: 20,
	},
});
