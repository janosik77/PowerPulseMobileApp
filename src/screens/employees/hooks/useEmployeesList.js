import { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import { fetchEmployeesAPI } from '../../../services/employeeService';
import { filterAndSortEmployees } from '../utils/employeesListHelpers';

export function useEmployeesList(navigation) {
	const { user } = useSelector((state) => state.auth);
	const isAdmin =
		user?.roleId === 1 || user?.role === 'ADMIN' || user?.roleName === 'ADMIN';

	const [employees, setEmployees] = useState([]);
	const [search, setSearch] = useState('');
	const [activeSort, setActiveSort] = useState('name');
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);
	const [error, setError] = useState(null);

	const loadEmployees = useCallback(async () => {
		try {
			setError(null);
			const data = await fetchEmployeesAPI();
			setEmployees(data || []);
		} catch (e) {
			setError(e.message);
		} finally {
			setLoading(false);
			setRefreshing(false);
		}
	}, []);

	useFocusEffect(
		useCallback(() => {
			loadEmployees();
		}, [loadEmployees]),
	);

	const onRefresh = useCallback(() => {
		setRefreshing(true);
		loadEmployees();
	}, [loadEmployees]);

	const handleOpenEmployeeDetail = useCallback(
		(item) => {
			navigation.navigate('EmployeeDetail', { employeeId: item.id });
		},
		[navigation],
	);

	const handleCreateEmployee = useCallback(() => {
		navigation.navigate('EmployeeForm', { mode: 'create' });
	}, [navigation]);

	const filteredEmployees = useMemo(
		() => filterAndSortEmployees(employees, search, activeSort),
		[employees, search, activeSort],
	);

	return {
		user,
		isAdmin,
		employees,
		search,
		setSearch,
		activeSort,
		setActiveSort,
		loading,
		refreshing,
		error,
		filteredEmployees,
		loadEmployees,
		onRefresh,
		handleOpenEmployeeDetail,
		handleCreateEmployee,
	};
}
