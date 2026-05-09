import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from '../screens/dashboard/DashboardScreen';
import VehicleDetailScreen from '../screens/vehicles/VehicleDetailScreen';
import theme from '../theme';

const Stack = createNativeStackNavigator();

const screenOptions = {
	headerStyle: { backgroundColor: theme.colors.background },
	headerTintColor: theme.colors.text,
	headerShadowVisible: false,
	contentStyle: { backgroundColor: theme.colors.background },
};

export default function DashboardStack() {
	return (
		<Stack.Navigator screenOptions={screenOptions}>
			<Stack.Screen
				name='Dashboard'
				component={DashboardScreen}
				options={{ headerShown: false }}
			/>
			<Stack.Screen
				name='VehicleDetail'
				component={VehicleDetailScreen}
				options={{ title: 'Vehicle' }}
			/>
		</Stack.Navigator>
	);
}
