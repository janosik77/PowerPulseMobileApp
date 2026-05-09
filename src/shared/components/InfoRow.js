import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import theme from '../../theme';

/**
 * Single labeled row used in detail screens.
 * label: string — left side label
 * value: string | node — right side or second line value
 * vertical: bool — stack label/value vertically instead of side-by-side
 */
export default function InfoRow({ label, value, vertical, style }) {
	if (vertical) {
		return (
			<View style={[styles.vertical, style]}>
				<Text style={styles.label}>{label}</Text>
				<Text style={styles.value}>{value ?? '—'}</Text>
			</View>
		);
	}
	return (
		<View style={[styles.row, style]}>
			<Text style={styles.label}>{label}</Text>
			<Text style={styles.valueRight}>{value ?? '—'}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	row: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		paddingVertical: theme.spacing.sm,
		borderBottomWidth: 1,
		borderBottomColor: theme.colors.border,
	},
	vertical: {
		paddingVertical: theme.spacing.sm,
		borderBottomWidth: 1,
		borderBottomColor: theme.colors.border,
	},
	label: {
		...theme.typography.label,
		color: theme.colors.muted,
		flex: 1,
	},
	value: {
		...theme.typography.body,
		color: theme.colors.text,
		marginTop: 2,
	},
	valueRight: {
		...theme.typography.body,
		color: theme.colors.text,
		flex: 2,
		textAlign: 'right',
	},
});
