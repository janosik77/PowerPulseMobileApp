import React from 'react';
import { View, StyleSheet } from 'react-native';
import theme from '../../theme';

export default function Screen({ children, style, center }) {
	return (
		<View style={[styles.container, center && styles.center, style]}>
			{children}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: theme.colors.background,
	},
	center: {
		justifyContent: 'center',
		alignItems: 'center',
	},
});
