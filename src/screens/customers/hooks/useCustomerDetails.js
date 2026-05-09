import { useCallback } from 'react';
import { Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { useCustomers } from '../../../hooks/useCustomers';

export function useCustomerDetails({ id, navigation }) {
	const {
		selectedCustomer: customer,
		selectedLoading: loading,
		selectedError: error,
		dispatchFetchCustomerById,
		dispatchDeleteCustomer,
		dispatchFetchCustomers,
	} = useCustomers();

	const { user } = useSelector((state) => state.auth);
	const isAdmin =
		user?.roleId === 1 || user?.role === 'ADMIN' || user?.roleName === 'ADMIN';

	const loadData = useCallback(() => {
		if (id) dispatchFetchCustomerById(id);
	}, [id, dispatchFetchCustomerById]);

	useFocusEffect(loadData);

	const handleDelete = useCallback(() => {
		if (!customer) return;
		Alert.alert(
			'Delete customer',
			`Delete "${customer.companyName}"? This action cannot be undone.`,
			[
				{ text: 'Cancel', style: 'cancel' },
				{
					text: 'Delete',
					style: 'destructive',
					onPress: async () => {
						const result = await dispatchDeleteCustomer(customer.id);
						if (result.error) {
							Alert.alert('Error', 'Failed to delete customer.');
							return;
						}
						dispatchFetchCustomers();
						navigation.goBack();
					},
				},
			],
		);
	}, [customer, dispatchDeleteCustomer, dispatchFetchCustomers, navigation]);

	return {
		customer,
		loading,
		error,
		isAdmin,
		loadData,
		handleDelete,
	};
}
