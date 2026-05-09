import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import DashboardStack from './DashboardStack';
import ProjectsStack from './ProjectsStack';
import MyTasksStack from './MyTasksStack';
import MoreStack from './MoreStack';
import theme from '../theme';

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
	return (
		<Tab.Navigator
			screenOptions={({ route }) => ({
				headerShown: false,
				tabBarStyle: {
					backgroundColor: theme.colors.surface,
					borderTopColor: theme.colors.border,
					borderTopWidth: 1,
					height: 62,
					paddingBottom: 8,
					paddingTop: 4,
				},
				tabBarActiveTintColor: theme.colors.accent,
				tabBarInactiveTintColor: theme.colors.muted,
				tabBarLabelStyle: {
					fontSize: 11,
					fontWeight: '500',
				},
				tabBarIcon: ({ focused, color, size }) => {
					let iconName;
					if (route.name === 'DashboardTab') {
						iconName = focused ? 'home' : 'home-outline';
					} else if (route.name === 'ProjectsTab') {
						iconName = focused ? 'briefcase' : 'briefcase-outline';
					} else if (route.name === 'MyTasksTab') {
						iconName = focused ? 'checkbox' : 'checkbox-outline';
					} else if (route.name === 'MoreTab') {
						iconName = focused ? 'grid' : 'grid-outline';
					}
					return <Ionicons name={iconName} size={size} color={color} />;
				},
			})}
		>
			<Tab.Screen
				name='DashboardTab'
				component={DashboardStack}
				options={{ title: 'Dashboard' }}
			/>
			<Tab.Screen
				name='ProjectsTab'
				component={ProjectsStack}
				options={{ title: 'Projects' }}
			/>
			<Tab.Screen
				name='MyTasksTab'
				component={MyTasksStack}
				options={{ title: 'My Tasks' }}
				listeners={({ navigation }) => ({
					tabPress: () => {
						navigation.navigate('MyTasksTab', { screen: 'MyTasksList' });
					},
				})}
			/>
			<Tab.Screen
				name='MoreTab'
				component={MoreStack}
				options={{ title: 'More' }}
			/>
		</Tab.Navigator>
	);
}
