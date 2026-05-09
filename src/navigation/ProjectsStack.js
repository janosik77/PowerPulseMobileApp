import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProjectsScreen from '../screens/projects/ProjectsScreen';
import ProjectDetailScreen from '../screens/projects/ProjectDetailScreen';
import ProjectFormScreen from '../screens/projects/ProjectFormScreen';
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

export default function ProjectsStack() {
	return (
		<Stack.Navigator screenOptions={screenOptions}>
			<Stack.Screen
				name='ProjectsList'
				component={ProjectsScreen}
				options={{ title: 'Projects' }}
			/>
			<Stack.Screen
				name='ProjectDetail'
				component={ProjectDetailScreen}
				options={{ title: 'Project' }}
			/>
			<Stack.Screen
				name='ProjectForm'
				component={ProjectFormScreen}
				options={({ route }) => ({
					title: route.params?.mode === 'edit' ? 'Edit Project' : 'New Project',
				})}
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
