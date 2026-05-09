import React from 'react';
import { View, StyleSheet } from 'react-native';
import theme from '../../theme';

export default function Card({ children, style }) {
	return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: theme.colors.surface,
		borderRadius: 10,
		padding: 12,
		borderWidth: 1,
		borderColor: theme.colors.border,
	},
});
