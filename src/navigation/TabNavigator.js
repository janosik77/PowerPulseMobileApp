import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/legacy/HomeScreen';
import WorkSessionsScreen from '../screens/workSessions/WorkSessionsScreen';
import theme from '../theme';
import { TouchableOpacity, Text } from 'react-native';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
	return (
		<Tab.Navigator
			screenOptions={({ navigation }) => ({
				headerStyle: { backgroundColor: theme.colors.brand },
				headerTintColor: theme.colors.text,
				headerLeft: () => (
					<TouchableOpacity
						onPress={() => navigation.getParent()?.openDrawer()}
						style={{ paddingLeft: 12 }}
					>
						<Text style={{ fontSize: 22, color: theme.colors.text }}>☰</Text>
					</TouchableOpacity>
				),
				tabBarStyle: {
					backgroundColor: theme.colors.surface,
					borderTopColor: theme.colors.border,
				},
				tabBarActiveTintColor: theme.colors.accent,
				tabBarInactiveTintColor: theme.colors.textSecondary,
			})}
		>
			<Tab.Screen name='Home' component={HomeScreen} />
			<Tab.Screen
				name='WorkSessions'
				component={WorkSessionsScreen}
				options={{ title: 'Work Sessions' }}
			/>
		</Tab.Navigator>
	);
}
