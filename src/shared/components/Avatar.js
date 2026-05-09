import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import theme from '../../theme';

function getInitials(name) {
	if (!name) return '?';
	const parts = name.trim().split(' ');
	if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
	return name.slice(0, 2).toUpperCase();
}

export default function Avatar({ uri, name, size = 40, style }) {
	const radius = size / 2;
	if (uri) {
		return (
			<Image
				source={{ uri }}
				style={[{ width: size, height: size, borderRadius: radius }, style]}
			/>
		);
	}
	return (
		<View
			style={[
				styles.placeholder,
				{ width: size, height: size, borderRadius: radius },
				style,
			]}
		>
			<Text style={[styles.initials, { fontSize: size * 0.36 }]}>
				{getInitials(name)}
			</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	placeholder: {
		backgroundColor: theme.colors.brand,
		alignItems: 'center',
		justifyContent: 'center',
	},
	initials: {
		color: theme.colors.text,
		fontWeight: '700',
	},
});
