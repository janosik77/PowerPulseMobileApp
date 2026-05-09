import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import AuthStack from './AuthStack';
import AppStack from './AppStack';

export default function RootNavigation() {
	const { token } = useSelector((state) => state.auth);
	return (
		<NavigationContainer>
			{token ? <AppStack /> : <AuthStack />}
		</NavigationContainer>
	);
}
