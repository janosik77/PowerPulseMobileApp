import { useCallback, useMemo, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { fetchVehiclesAPI } from '../../../services/vehicleService';
import { VEHICLE_STATUS } from '../../../shared/utils/enums';
import { isAdminUser, filterVehicles } from '../utils/vehiclesListHelpers';

export default function useVehiclesList() {
	const navigation = useNavigation();
	const { user } = useSelector((state) => state.auth);
	const isAdmin = isAdminUser(user);

	const [vehicles, setVehicles] = useState([]);
	const [imageVersion, setImageVersion] = useState(0);
	const [search, setSearch] = useState('');
	const [activeFilter, setActiveFilter] = useState('all');
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);
	const [error, setError] = useState(null);

	const loadVehicles = useCallback(async () => {
		try {
			setError(null);
			const data = await fetchVehiclesAPI();
			setVehicles(data || []);
			setImageVersion((prev) => prev + 1);
		} catch (e) {
			setError(e.message);
		} finally {
			setLoading(false);
			setRefreshing(false);
		}
	}, []);

	useFocusEffect(
		useCallback(() => {
			loadVehicles();
		}, [loadVehicles]),
	);

	const filteredVehicles = useMemo(
		() => filterVehicles(vehicles, search, activeFilter),
		[vehicles, search, activeFilter],
	);

	const onRefresh = useCallback(() => {
		setRefreshing(true);
		loadVehicles();
	}, [loadVehicles]);

	const handleOpenVehicleDetail = useCallback(
		(vehicleId) => {
			navigation.navigate('VehicleDetail', { vehicleId });
		},
		[navigation],
	);

	const handleCreateVehicle = useCallback(() => {
		navigation.navigate('VehicleForm', { mode: 'create' });
	}, [navigation]);

	return {
		user,
		isAdmin,
		vehicles,
		search,
		setSearch,
		activeFilter,
		setActiveFilter,
		loading,
		refreshing,
		error,
		filteredVehicles,
		imageVersion,
		loadVehicles,
		onRefresh,
		handleOpenVehicleDetail,
		handleCreateVehicle,
	};
}
