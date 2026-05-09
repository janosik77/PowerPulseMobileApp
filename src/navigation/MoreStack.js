import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MoreScreen from '../screens/more/MoreScreen';
import CustomersScreen from '../screens/customers/CustomersScreen';
import CustomerDetailScreen from '../screens/customers/CustomerDetailScreen';
import CustomerFormScreen from '../screens/customers/CustomerFormScreen';
import EmployeesScreen from '../screens/employees/EmployeesScreen';
import EmployeeDetailScreen from '../screens/employees/EmployeeDetailScreen';
import EmployeeFormScreen from '../screens/employees/EmployeeFormScreen';
import VehiclesScreen from '../screens/vehicles/VehiclesScreen';
import VehicleDetailScreen from '../screens/vehicles/VehicleDetailScreen';
import VehicleFormScreen from '../screens/vehicles/VehicleFormScreen';
import WorkSessionsScreen from '../screens/workSessions/WorkSessionsScreen';
import WorkSessionDetailScreen from '../screens/workSessions/WorkSessionDetailScreen';
import WorkSessionFormScreen from '../screens/workSessions/WorkSessionFormScreen';
import KnowledgeBaseScreen from '../screens/knowledge/KnowledgeBaseScreen';
import KnowledgeArticleScreen from '../screens/knowledge/KnowledgeArticleScreen';
import KnowledgeArticleFormScreen from '../screens/knowledge/KnowledgeArticleFormScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';
import theme from '../theme';

const Stack = createNativeStackNavigator();

const screenOptions = {
	headerStyle: { backgroundColor: theme.colors.background },
	headerTintColor: theme.colors.text,
	headerShadowVisible: false,
	contentStyle: { backgroundColor: theme.colors.background },
};

export default function MoreStack() {
	return (
		<Stack.Navigator screenOptions={screenOptions}>
			<Stack.Screen
				name='More'
				component={MoreScreen}
				options={{ headerShown: false }}
			/>
			{/* Customers */}
			<Stack.Screen
				name='CustomersList'
				component={CustomersScreen}
				options={{ title: 'Customers' }}
			/>
			<Stack.Screen
				name='CustomerDetail'
				component={CustomerDetailScreen}
				options={{ title: 'Customer' }}
			/>
			<Stack.Screen
				name='CustomerForm'
				component={CustomerFormScreen}
				options={{ title: 'Customer' }}
			/>
			{/* Employees */}
			<Stack.Screen
				name='EmployeesList'
				component={EmployeesScreen}
				options={{ title: 'Employees' }}
			/>
			<Stack.Screen
				name='EmployeeDetail'
				component={EmployeeDetailScreen}
				options={{ title: 'Employee' }}
			/>
			<Stack.Screen
				name='EmployeeForm'
				component={EmployeeFormScreen}
				options={({ route }) => ({
					title:
						route.params?.mode === 'edit' ? 'Edit Employee' : 'New Employee',
				})}
			/>
			{/* Vehicles */}
			<Stack.Screen
				name='VehiclesList'
				component={VehiclesScreen}
				options={{ title: 'Vehicles' }}
			/>
			<Stack.Screen
				name='VehicleDetail'
				component={VehicleDetailScreen}
				options={{ title: 'Vehicle' }}
			/>
			<Stack.Screen
				name='VehicleForm'
				component={VehicleFormScreen}
				options={({ route }) => ({
					title: route.params?.mode === 'edit' ? 'Edit Vehicle' : 'New Vehicle',
				})}
			/>
			{/* Work Sessions */}
			<Stack.Screen
				name='WorkSessionsList'
				component={WorkSessionsScreen}
				options={{ title: 'Work Sessions' }}
			/>
			<Stack.Screen
				name='WorkSessionDetail'
				component={WorkSessionDetailScreen}
				options={{ title: 'Work Session' }}
			/>
			<Stack.Screen
				name='WorkSessionForm'
				component={WorkSessionFormScreen}
				options={{ title: 'New Session' }}
			/>
			{/* Knowledge Base */}
			<Stack.Screen
				name='KnowledgeBase'
				component={KnowledgeBaseScreen}
				options={{ title: 'Knowledge Base' }}
			/>
			<Stack.Screen
				name='KnowledgeArticle'
				component={KnowledgeArticleScreen}
				options={{ title: 'Article' }}
			/>
			<Stack.Screen
				name='KnowledgeArticleForm'
				component={KnowledgeArticleFormScreen}
				options={({ route }) => ({
					title: route.params?.mode === 'edit' ? 'Edit Article' : 'New Article',
				})}
			/>
			{/* Settings */}
			<Stack.Screen
				name='Settings'
				component={SettingsScreen}
				options={{ title: 'Settings' }}
			/>
		</Stack.Navigator>
	);
}
