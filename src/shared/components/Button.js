import React from 'react';
import {
	TouchableOpacity,
	Text,
	StyleSheet,
	ActivityIndicator,
} from 'react-native';
import theme from '../../theme';

export default function UIButton({
	title,
	onPress,
	disabled,
	style,
	textStyle,
	loading,
	color,
}) {
	const bg = disabled ? theme.colors.border : color || theme.colors.accent;
	return (
		<TouchableOpacity
			onPress={onPress}
			disabled={disabled || loading}
			style={[styles.button, { backgroundColor: bg }, style]}
		>
			{loading ? (
				<ActivityIndicator color={theme.colors.text} />
			) : (
				<Text style={[styles.text, textStyle]}>{title}</Text>
			)}
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	button: {
		paddingVertical: 12,
		paddingHorizontal: 16,
		borderRadius: 8,
		alignItems: 'center',
	},
	text: {
		color: theme.colors.text,
		fontWeight: '600',
	},
});
