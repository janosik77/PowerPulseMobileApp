import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import theme from '../../theme';

export default function Input({ style, ...props }) {
	return (
		<TextInput
			placeholderTextColor={theme.colors.muted}
			style={[styles.input, style]}
			{...props}
		/>
	);
}

const styles = StyleSheet.create({
	input: {
		borderWidth: 1.5,
		borderColor: '#2E4A63',
		borderRadius: theme.radius.md,
		paddingHorizontal: 14,
		paddingVertical: 13,
		color: '#FFFFFF',
		backgroundColor: theme.colors.surfaceElevated,
		fontSize: 15,
	},
});
