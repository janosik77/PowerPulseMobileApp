import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MyTasksScreen from '../screens/tasks/MyTasksScreen';
import TaskDetailScreen from '../screens/tasks/TaskDetailScreen';
import TaskFormScreen from '../screens/tasks/TaskFormScreen';
import theme from '../theme';

const Stack = createNativeStackNavigator();

const screenOptions = {
	headerStyle: { backgroundColor: theme.colors.background },
	headerTintColor: theme.colors.text,
	headerShadowVisible: false,
	contentStyle: { backgroundColor: theme.colors.background },
};

export default function MyTasksStack() {
	return (
		<Stack.Navigator screenOptions={screenOptions}>
			<Stack.Screen
				name='MyTasksList'
				component={MyTasksScreen}
				options={{ title: 'My Tasks' }}
			/>
			<Stack.Screen
				name='TaskDetail'
				component={TaskDetailScreen}
				options={{ title: 'Task' }}
			/>
			<Stack.Screen
				name='TaskForm'
				component={TaskFormScreen}
				options={({ route }) => ({
					title: route.params?.mode === 'edit' ? 'Edit Task' : 'New Task',
				})}
			/>
		</Stack.Navigator>
	);
}
