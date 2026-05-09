import React from 'react';
import { Provider } from 'react-redux';
import store from './store';
import RootNavigation from '../navigation';
import theme from '../theme';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet, View } from 'react-native';

export default function App() {
	return (
		<Provider store={store}>
			<SafeAreaProvider>
				<View style={styles.container}>
					<RootNavigation />
				</View>
			</SafeAreaProvider>
		</Provider>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: theme.colors.background },
});
