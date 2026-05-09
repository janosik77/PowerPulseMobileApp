import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CustomersScreen from '../screens/customers/CustomersScreen';
import CustomerDetailScreen from '../screens/customers/CustomerDetailScreen';
import CustomerFormScreen from '../screens/customers/CustomerFormScreen';
import theme from '../theme';
import { TouchableOpacity, Text } from 'react-native';

const Stack = createNativeStackNavigator();

export default function CustomersStack() {
	return (
		<Stack.Navigator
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
			})}
		>
			<Stack.Screen
				name='CustomersList'
				component={CustomersScreen}
				options={{ title: 'Customers' }}
			/>
			<Stack.Screen
				name='CustomerDetail'
				component={CustomerDetailScreen}
				options={{ title: 'Customer details' }}
			/>
			<Stack.Screen
				name='CustomerForm'
				component={CustomerFormScreen}
				options={{ title: 'Customer form' }}
			/>
		</Stack.Navigator>
	);
}
