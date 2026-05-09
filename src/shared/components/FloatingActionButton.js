import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import theme from '../../theme';

export default function FloatingActionButton({ onPress, icon = '+', style }) {
	return (
		<TouchableOpacity
			onPress={onPress}
			style={[styles.fab, style]}
			activeOpacity={0.8}
		>
			<Text style={styles.icon}>{icon}</Text>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	fab: {
		position: 'absolute',
		bottom: theme.spacing.xl,
		right: theme.spacing.xl,
		width: 56,
		height: 56,
		borderRadius: 28,
		backgroundColor: theme.colors.accent,
		alignItems: 'center',
		justifyContent: 'center',
		...theme.shadow.card,
	},
	icon: {
		fontSize: 28,
		color: theme.colors.text,
		fontWeight: '300',
		lineHeight: 32,
	},
});
