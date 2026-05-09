import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import theme from '../../theme';

export default function Badge({ label, color, bgColor, style }) {
	return (
		<View
			style={[
				styles.badge,
				{ backgroundColor: bgColor || theme.colors.brand },
				style,
			]}
		>
			<Text style={[styles.text, { color: color || theme.colors.text }]}>
				{label}
			</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	badge: {
		paddingHorizontal: theme.spacing.sm,
		paddingVertical: 3,
		borderRadius: theme.radius.full,
		alignSelf: 'flex-start',
	},
	text: {
		...theme.typography.caption,
		fontWeight: '600',
		textTransform: 'uppercase',
		letterSpacing: 0.4,
	},
});
