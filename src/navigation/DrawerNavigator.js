import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import SettingsScreen from '../screens/settings/SettingsScreen';
import CustomersStack from './CustomersStack';
import DrawerContent from '../components/DrawerContent';
import theme from '../theme';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
	return (
		<Drawer.Navigator
			drawerContent={(props) => <DrawerContent {...props} />}
			screenOptions={{
				headerStyle: { backgroundColor: theme.colors.brand },
				headerTintColor: theme.colors.text,
				drawerStyle: { backgroundColor: theme.colors.surface },
				drawerActiveTintColor: theme.colors.accent,
				drawerInactiveTintColor: theme.colors.textSecondary,
			}}
		>
			<Drawer.Screen
				name='Main'
				component={TabNavigator}
				options={{ headerShown: false, title: 'Home' }}
			/>
			<Drawer.Screen
				name='Customers'
				component={CustomersStack}
				options={{ headerShown: false, title: 'Customers' }}
			/>
			<Drawer.Screen name='Settings' component={SettingsScreen} />
		</Drawer.Navigator>
	);
}
