import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	fetchCustomers,
	fetchCustomerById,
	createCustomer,
	updateCustomer,
	deleteCustomer,
	setSearch,
	toggleSort,
	setCurrentPage,
	clearSelectedCustomer,
} from '../app/store/customers';

export const useCustomers = () => {
	const dispatch = useDispatch();
	const {
		data,
		loading,
		error,
		selectedCustomer,
		selectedLoading,
		selectedError,
		filters,
	} = useSelector((state) => state.customers);

	// ── Dispatch actions ────────────────────────────────────────────────
	const dispatchFetchCustomers = useCallback(
		() => dispatch(fetchCustomers()),
		[dispatch],
	);

	const loadCustomerById = useCallback(
		(id) => dispatch(fetchCustomerById(id)),
		[dispatch],
	);

	const addCustomer = useCallback(
		(customerData) => dispatch(createCustomer(customerData)),
		[dispatch],
	);

	const editCustomer = useCallback(
		(id, customerData) => dispatch(updateCustomer({ id, data: customerData })),
		[dispatch],
	);

	const removeCustomer = useCallback(
		(id) => dispatch(deleteCustomer(id)),
		[dispatch],
	);

	const handleSearch = useCallback(
		(text) => dispatch(setSearch(text)),
		[dispatch],
	);

	const handleSort = useCallback(
		(column) => dispatch(toggleSort(column)),
		[dispatch],
	);

	const changePage = useCallback(
		(page) => dispatch(setCurrentPage(page)),
		[dispatch],
	);

	const clearSelected = useCallback(() => {
		dispatch(clearSelectedCustomer());
	}, [dispatch]);

	// ── Client-side pagination / filtering ──────────────────────────────
	const getPaginatedData = useCallback(() => {
		const search = (filters?.search ?? '').toLowerCase();
		const filtered = search
			? data.filter(
					(c) =>
						(c.companyName ?? '').toLowerCase().includes(search) ||
						(c.contactPersonFullName ?? '').toLowerCase().includes(search) ||
						(c.email ?? '').toLowerCase().includes(search),
				)
			: data;

		const { currentPage = 0, pageSize = 50 } = filters ?? {};
		const start = currentPage * pageSize;
		return filtered.slice(start, start + pageSize);
	}, [data, filters]);

	return {
		data,
		loading,
		error,
		selectedCustomer,
		selectedLoading,
		selectedError,
		filters,
		// Screen-facing API
		dispatchFetchCustomers,
		dispatchFetchCustomerById: loadCustomerById,
		dispatchCreateCustomer: addCustomer,
		dispatchUpdateCustomer: editCustomer,
		dispatchDeleteCustomer: removeCustomer,
		getPaginatedData,
		handleSearch,
		handleSort,
		// Aliases for convenience
		loadCustomerById,
		addCustomer,
		editCustomer,
		removeCustomer,
		changePage,
		clearSelected,
	};
};
