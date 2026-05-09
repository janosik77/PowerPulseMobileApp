import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlatList, RefreshControl } from 'react-native';
import FilterChips from '../../shared/components/FilterChips';
import theme from '../../theme';
import { SORT_OPTIONS } from './constants/employeeSortOptions';
import { useEmployeesList } from './hooks/useEmployeesList';
import EmployeesSearchBar from './components/list/EmployeesSearchBar';
import EmployeesErrorState from './components/list/EmployeesErrorState';
import EmployeesEmptyState from './components/list/EmployeesEmptyState';
import EmployeeCard from './components/list/EmployeeCard';
import AddEmployeeFab from './components/list/AddEmployeeFab';
import styles from './styles/employeesScreenStyles';

export default function EmployeesScreen({ navigation }) {
	const {
		isAdmin,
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
	} = useEmployeesList(navigation);

	return (
		<SafeAreaView style={styles.safe}>
			<EmployeesSearchBar
				value={search}
				onChangeText={setSearch}
				onClear={() => setSearch('')}
			/>

			<FilterChips
				tabs={SORT_OPTIONS}
				activeTab={activeSort}
				onTabChange={setActiveSort}
			/>

			{error ? (
				<EmployeesErrorState error={error} onRetry={loadEmployees} />
			) : (
				<FlatList
					data={filteredEmployees}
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
					ListEmptyComponent={<EmployeesEmptyState loading={loading} />}
					renderItem={({ item }) => (
						<EmployeeCard
							employee={item}
							onPress={() => handleOpenEmployeeDetail(item)}
						/>
					)}
				/>
			)}

			{isAdmin && <AddEmployeeFab onPress={handleCreateEmployee} />}
		</SafeAreaView>
	);
}
