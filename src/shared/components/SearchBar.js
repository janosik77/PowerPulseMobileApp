import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import theme from '../../theme';

export default function SearchBar({
	value,
	onChangeText,
	placeholder = 'Search...',
	style,
}) {
	return (
		<View style={[styles.container, style]}>
			<Text style={styles.icon}>🔍</Text>
			<TextInput
				value={value}
				onChangeText={onChangeText}
				placeholder={placeholder}
				placeholderTextColor={theme.colors.muted}
				style={styles.input}
				autoCapitalize='none'
				autoCorrect={false}
				returnKeyType='search'
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: theme.colors.surface,
		borderWidth: 1,
		borderColor: theme.colors.border,
		borderRadius: theme.radius.md,
		paddingHorizontal: theme.spacing.md,
		height: 44,
	},
	icon: {
		fontSize: 16,
		marginRight: theme.spacing.sm,
	},
	input: {
		flex: 1,
		color: theme.colors.text,
		...theme.typography.body,
	},
});
