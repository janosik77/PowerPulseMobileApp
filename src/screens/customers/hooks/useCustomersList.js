import { useState, useCallback } from 'react';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { useCustomers } from '../../../hooks/useCustomers';

export function useCustomersList() {
	const navigation = useNavigation();
	const {
		data,
		loading,
		error,
		dispatchFetchCustomers,
		getPaginatedData,
		handleSearch,
		handleSort,
		filters,
	} = useCustomers();
	const [refreshing, setRefreshing] = useState(false);
	const [activeSort, setActiveSort] = useState('companyName');
	const { user } = useSelector((state) => state.auth);

	const isAdmin =
		user?.roleId === 1 || user?.role === 'ADMIN' || user?.roleName === 'ADMIN';

	useFocusEffect(
		useCallback(() => {
			dispatchFetchCustomers();
		}, [dispatchFetchCustomers]),
	);

	const onRefresh = useCallback(() => {
		setRefreshing(true);
		dispatchFetchCustomers().finally(() => setRefreshing(false));
	}, [dispatchFetchCustomers]);

	const handleSortPress = useCallback(
		(key) => {
			setActiveSort(key);
			handleSort(key);
		},
		[handleSort],
	);

	const handleOpenCustomerDetail = useCallback(
		(item) => {
			navigation.navigate('CustomerDetail', { id: item.id });
		},
		[navigation],
	);

	const handleCreateCustomer = useCallback(() => {
		navigation.navigate('CustomerForm', { mode: 'create' });
	}, [navigation]);

	const customers = getPaginatedData();

	return {
		navigation,
		data,
		loading,
		error,
		dispatchFetchCustomers,
		getPaginatedData,
		handleSearch,
		handleSort,
		filters,
		refreshing,
		activeSort,
		isAdmin,
		customers,
		onRefresh,
		handleSortPress,
		handleOpenCustomerDetail,
		handleCreateCustomer,
	};
}
