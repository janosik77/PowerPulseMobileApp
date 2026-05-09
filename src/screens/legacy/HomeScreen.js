import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { performLogout } from '../../app/store/auth';
import Button from '../../shared/components/Button';
import Screen from '../../shared/components/Screen';
import theme from '../../theme';

export default function HomeScreen() {
	const dispatch = useDispatch();
	return (
		<Screen center style={styles.screen}>
			<Text style={styles.title}>Welcome to PowerPulse!</Text>
			<Button
				title='Log Out'
				onPress={() => dispatch(performLogout())}
				style={styles.button}
			/>
		</Screen>
	);
}

const styles = StyleSheet.create({
	screen: { padding: 16 },
	title: {
		fontSize: 24,
		fontWeight: 'bold',
		marginBottom: 24,
		color: theme.colors.text,
	},
	button: { width: '60%' },
});
