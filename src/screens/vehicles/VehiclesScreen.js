import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlatList, RefreshControl } from 'react-native';
import FilterChips from '../../shared/components/FilterChips';
import theme from '../../theme';
import { STATUS_FILTERS } from './constants/vehicleStatusFilters';
import useVehiclesList from './hooks/useVehiclesList';
import styles from './styles/vehiclesScreenStyles';
import VehiclesSearchBar from './components/list/VehiclesSearchBar';
import VehicleCard from './components/list/VehicleCard';
import VehiclesEmptyState from './components/list/VehiclesEmptyState';
import VehiclesErrorState from './components/list/VehiclesErrorState';
import AddVehicleFab from './components/list/AddVehicleFab';

export default function VehiclesScreen() {
	const {
		isAdmin,
		search,
		setSearch,
		activeFilter,
		setActiveFilter,
		loading,
		refreshing,
		error,
		filteredVehicles,
		imageVersion,
		onRefresh,
		handleOpenVehicleDetail,
		handleCreateVehicle,
		loadVehicles,
	} = useVehiclesList();

	return (
		<SafeAreaView style={styles.safe}>
			<VehiclesSearchBar value={search} onChangeText={setSearch} />
			<FilterChips
				tabs={STATUS_FILTERS}
				activeTab={activeFilter}
				onTabChange={setActiveFilter}
			/>

			{error ? (
				<VehiclesErrorState error={error} onRetry={loadVehicles} />
			) : (
				<FlatList
					data={filteredVehicles}
					keyExtractor={(item) => String(item.id)}
					contentContainerStyle={styles.list}
					refreshControl={
						<RefreshControl
							refreshing={refreshing}
							onRefresh={onRefresh}
							tintColor={theme.colors.accent}
							colors={[theme.colors.accent]}
						/>
					}
					ListEmptyComponent={<VehiclesEmptyState loading={loading} />}
					renderItem={({ item }) => (
						<VehicleCard
							vehicle={item}
							imageVersion={imageVersion}
							onPress={() => handleOpenVehicleDetail(item.id)}
						/>
					)}
				/>
			)}
			{isAdmin && <AddVehicleFab onPress={handleCreateVehicle} />}
		</SafeAreaView>
	);
}
