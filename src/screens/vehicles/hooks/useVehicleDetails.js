import { useCallback, useState } from 'react';
import { Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import {
	fetchVehicleByIdAPI,
	createVehicleIssueAPI,
	updateVehicleIssueAPI,
	returnVehicleAPI,
	deleteVehicleAPI,
	assignVehicleAPI,
} from '../../../services/vehicleService';
import { fetchEmployeeSelectOptionsAPI } from '../../../services/employeeService';
import {
	isAdminUser,
	getVehicleTitle,
	getIssueStatusMeta,
} from '../utils/vehicleDetailsHelpers';

export default function useVehicleDetails({ vehicleId, navigation }) {
	const { user } = useSelector((state) => state.auth);
	const isAdmin = isAdminUser(user);
	const currentEmployeeId =
		user?.employeeId != null ? String(user.employeeId) : null;

	const [vehicle, setVehicle] = useState(null);
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);
	const [error, setError] = useState(null);
	const [returningId, setReturningId] = useState(null);
	const [showIssueSheet, setShowIssueSheet] = useState(false);
	const [issueDesc, setIssueDesc] = useState('');
	const [issueSubmitting, setIssueSubmitting] = useState(false);
	const [issueStatusUpdating, setIssueStatusUpdating] = useState(null);
	const [showAssignSheet, setShowAssignSheet] = useState(false);
	const [assignEmployees, setAssignEmployees] = useState([]);
	const [assignEmployeeId, setAssignEmployeeId] = useState(null);
	const [assignNote, setAssignNote] = useState('');
	const [assignSubmitting, setAssignSubmitting] = useState(false);

	const load = useCallback(() => {
		if (!vehicleId) {
			setLoading(false);
			return;
		}

		setError(null);
		fetchVehicleByIdAPI(vehicleId)
			.then((data) => {
				setVehicle(data);
				navigation.setOptions({ title: getVehicleTitle(data) });
			})
			.catch((e) => setError(e.message))
			.finally(() => {
				setLoading(false);
				setRefreshing(false);
			});
	}, [vehicleId, navigation]);

	useFocusEffect(
		useCallback(() => {
			load();
		}, [load]),
	);

	const onRefresh = useCallback(() => {
		setRefreshing(true);
		load();
	}, [load]);

	const handleReturnVehicle = useCallback(
		(assignment) => {
			const assignmentEmployeeId =
				assignment?.employeeId != null ? String(assignment.employeeId) : null;
			const canReturn =
				isAdmin ||
				(currentEmployeeId && assignmentEmployeeId === currentEmployeeId);

			if (!canReturn) {
				Alert.alert(
					'Access denied',
					'You can return only your own assigned vehicle.',
				);
				return;
			}

			Alert.alert(
				'Return Vehicle',
				`Return vehicle from ${assignment.employeeFullName ?? 'this employee'}?`,
				[
					{ text: 'Cancel', style: 'cancel' },
					{
						text: 'Return',
						style: 'destructive',
						onPress: async () => {
							setReturningId(assignment.id);
							try {
								await returnVehicleAPI(vehicleId, assignment.employeeId);
								await load();
							} catch (e) {
								Alert.alert('Error', e.message || 'Failed to return vehicle.');
							} finally {
								setReturningId(null);
							}
						},
					},
				],
			);
		},
		[currentEmployeeId, isAdmin, load, vehicleId],
	);

	const canReturnAssignment = useCallback(
		(assignment) => {
			if (isAdmin) return true;
			const assignmentEmployeeId =
				assignment?.employeeId != null ? String(assignment.employeeId) : null;
			return !!currentEmployeeId && assignmentEmployeeId === currentEmployeeId;
		},
		[currentEmployeeId, isAdmin],
	);

	const handleChangeIssueStatus = useCallback(
		(issue) => {
			const options = [
				{ label: 'Open', value: 0 },
				{ label: 'In Progress', value: 1 },
				{ label: 'Resolved', value: 2 },
				{ label: 'Closed', value: 3 },
			];

			Alert.alert(
				'Change status',
				`Current: ${getIssueStatusMeta(issue).label}`,
				[
					...options
						.filter((option) => option.value !== issue.status)
						.map((option) => ({
							text: option.label,
							onPress: async () => {
								setIssueStatusUpdating(issue.id);
								try {
									await updateVehicleIssueAPI(vehicleId, issue.id, {
										status: option.value,
									});
									await load();
								} catch (e) {
									Alert.alert('Error', e.message || 'Failed to update status.');
								} finally {
									setIssueStatusUpdating(null);
								}
							},
						})),
					{ text: 'Cancel', style: 'cancel' },
				],
			);
		},
		[load, vehicleId],
	);

	const handleSubmitIssue = useCallback(async () => {
		if (!issueDesc.trim()) {
			Alert.alert('Validation', 'Issue description is required.');
			return;
		}

		setIssueSubmitting(true);
		try {
			await createVehicleIssueAPI(vehicleId, {
				description: issueDesc.trim(),
				status: 0,
			});
			setShowIssueSheet(false);
			setIssueDesc('');
			await load();
		} catch (e) {
			Alert.alert('Error', e.message || 'Failed to submit issue.');
		} finally {
			setIssueSubmitting(false);
		}
	}, [issueDesc, load, vehicleId]);

	const handleDelete = useCallback(() => {
		if (!vehicle) return;

		Alert.alert(
			'Delete Vehicle',
			`Are you sure you want to delete vehicle ${vehicle.make ?? ''} ${vehicle.model ?? ''} (${vehicle.plateNumber ?? ''})? This action cannot be undone.`,
			[
				{ text: 'Cancel', style: 'cancel' },
				{
					text: 'Delete',
					style: 'destructive',
					onPress: async () => {
						try {
							await deleteVehicleAPI(vehicle.id);
							navigation.goBack();
						} catch (e) {
							Alert.alert('Error', e.message || 'Failed to delete vehicle.');
						}
					},
				},
			],
		);
	}, [navigation, vehicle]);

	const openAssignSheet = useCallback(async () => {
		setAssignNote('');
		setAssignEmployeeId(null);
		try {
			const data = await fetchEmployeeSelectOptionsAPI();
			setAssignEmployees(data || []);
		} catch {
			setAssignEmployees([]);
		}
		setShowAssignSheet(true);
	}, []);

	const handleAssign = useCallback(async () => {
		if (!assignEmployeeId) {
			Alert.alert('Error', 'Select an employee.');
			return;
		}

		setAssignSubmitting(true);
		try {
			await assignVehicleAPI(
				vehicleId,
				assignEmployeeId,
				assignNote.trim() || null,
			);
			setShowAssignSheet(false);
			await load();
		} catch (e) {
			Alert.alert('Error', e.message || 'Failed to assign vehicle.');
		} finally {
			setAssignSubmitting(false);
		}
	}, [assignEmployeeId, assignNote, load, vehicleId]);

	return {
		user,
		isAdmin,
		vehicle,
		loading,
		refreshing,
		error,
		returningId,
		showIssueSheet,
		issueDesc,
		issueSubmitting,
		issueStatusUpdating,
		showAssignSheet,
		assignEmployees,
		assignEmployeeId,
		assignNote,
		assignSubmitting,
		load,
		onRefresh,
		handleReturnVehicle,
		canReturnAssignment,
		handleChangeIssueStatus,
		handleSubmitIssue,
		handleDelete,
		openAssignSheet,
		handleAssign,
		setShowIssueSheet,
		setIssueDesc,
		setShowAssignSheet,
		setAssignEmployeeId,
		setAssignNote,
	};
}
