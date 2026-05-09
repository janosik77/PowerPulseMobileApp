import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
	View,
	FlatList,
	RefreshControl,
	ActivityIndicator,
} from 'react-native';
import CustomerListItem from '../../components/CustomerListItem';
import theme from '../../theme';
import FilterChips from '../../shared/components/FilterChips';
import { CUSTOMER_SORT_OPTIONS } from './constants/customerSortOptions';
import { useCustomersList } from './hooks/useCustomersList';
import CustomersSearchBar from './components/list/CustomersSearchBar.js';
import CustomersEmptyState from './components/list/CustomersEmptyState.js';
import CustomersErrorState from './components/list/CustomersErrorState.js';
import AddCustomerFab from './components/list/AddCustomerFab.js';
import styles from './styles/customersScreenStyles';

export default function CustomersScreen() {
	const {
		data,
		loading,
		error,
		dispatchFetchCustomers,
		handleSearch,
		filters,
		refreshing,
		activeSort,
		isAdmin,
		customers,
		onRefresh,
		handleSortPress,
		handleOpenCustomerDetail,
		handleCreateCustomer,
	} = useCustomersList();

	return (
		<SafeAreaView style={styles.safe}>
			<CustomersSearchBar
				value={filters?.search || ''}
				onChangeText={handleSearch}
			/>

			<FilterChips
				tabs={CUSTOMER_SORT_OPTIONS}
				activeTab={activeSort}
				onTabChange={handleSortPress}
			/>

			{loading && !refreshing ? (
				<View style={styles.center}>
					<ActivityIndicator color={theme.colors.accent} />
				</View>
			) : error ? (
				<CustomersErrorState error={error} onRetry={dispatchFetchCustomers} />
			) : (
				<FlatList
					data={customers}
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
					ListEmptyComponent={<CustomersEmptyState />}
					renderItem={({ item }) => (
						<CustomerListItem
							customer={item}
							onPress={() => handleOpenCustomerDetail(item)}
						/>
					)}
				/>
			)}
			{isAdmin ? <AddCustomerFab onPress={handleCreateCustomer} /> : null}
		</SafeAreaView>
	);
}
