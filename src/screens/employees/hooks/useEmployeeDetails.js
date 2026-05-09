import { useCallback, useState } from 'react';
import {
	useNavigation,
	useRoute,
	useFocusEffect,
} from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { Alert } from 'react-native';
import {
	fetchEmployeeDetailAPI,
	deleteEmployeeAPI,
} from '../../../services/employeeService';
import {
	normalizeEmployee,
	getEmployeeFullName,
	isAdminUser,
} from '../utils/employeeDetailsHelpers';

export function useEmployeeDetails() {
	const route = useRoute();
	const navigation = useNavigation();
	const { employeeId } = route.params ?? {};

	const [employee, setEmployee] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [isPublicOnly, setIsPublicOnly] = useState(false);

	const { user: currentUser } = useSelector((state) => state.auth);
	const isAdmin = isAdminUser(currentUser);

	const load = useCallback(() => {
		if (!employeeId) {
			setLoading(false);
			return;
		}

		setLoading(true);
		setError(null);
		fetchEmployeeDetailAPI(employeeId)
			.then(({ data, isPublicOnly: pub }) => {
				setEmployee(data);
				setIsPublicOnly(pub);
			})
			.catch((e) => setError(e.message))
			.finally(() => setLoading(false));
	}, [employeeId]);

	useFocusEffect(load);

	const handleDelete = useCallback(() => {
		if (!employee) return;
		const { person } = normalizeEmployee(employee);
		const fullName = getEmployeeFullName(employee, person);

		Alert.alert(
			'Delete employee',
			`Delete "${fullName}"? This action cannot be undone.`,
			[
				{ text: 'Cancel', style: 'cancel' },
				{
					text: 'Delete',
					style: 'destructive',
					onPress: async () => {
						try {
							await deleteEmployeeAPI(employee.id);
							navigation.goBack();
						} catch {
							Alert.alert('Error', 'Failed to delete employee.');
						}
					},
				},
			],
		);
	}, [employee, navigation]);

	return {
		employee,
		loading,
		error,
		isPublicOnly,
		currentUser,
		isAdmin,
		load,
		handleDelete,
	};
}
