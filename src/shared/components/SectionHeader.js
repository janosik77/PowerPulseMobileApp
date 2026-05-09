import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import theme from '../../theme';

export default function SectionHeader({ title, action, style }) {
	return (
		<View style={[styles.row, style]}>
			<Text style={styles.title}>{title}</Text>
			{action || null}
		</View>
	);
}

const styles = StyleSheet.create({
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		marginBottom: theme.spacing.sm,
		paddingHorizontal: theme.spacing.md,
	},
	title: {
		...theme.typography.h4,
		color: theme.colors.textSecondary,
		textTransform: 'uppercase',
		letterSpacing: 0.8,
	},
});
