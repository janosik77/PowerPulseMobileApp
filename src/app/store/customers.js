import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
	fetchCustomersAPI,
	fetchCustomerByIdAPI,
	createCustomerAPI,
	updateCustomerAPI,
	deleteCustomerAPI,
} from '../../services/api';

export const fetchCustomers = createAsyncThunk(
	'customers/fetchCustomers',
	async (_, { rejectWithValue }) => {
		try {
			const data = await fetchCustomersAPI();
			return data;
		} catch (error) {
			return rejectWithValue(error.message);
		}
	},
);

export const fetchCustomerById = createAsyncThunk(
	'customers/fetchCustomerById',
	async (id, { rejectWithValue }) => {
		try {
			const data = await fetchCustomerByIdAPI(id);
			return data;
		} catch (error) {
			return rejectWithValue(error.message);
		}
	},
);

export const createCustomer = createAsyncThunk(
	'customers/createCustomer',
	async (data, { rejectWithValue }) => {
		try {
			const result = await createCustomerAPI(data);
			return result;
		} catch (error) {
			return rejectWithValue(error.message);
		}
	},
);

export const updateCustomer = createAsyncThunk(
	'customers/updateCustomer',
	async ({ id, data }, { rejectWithValue }) => {
		try {
			const result = await updateCustomerAPI(id, data);
			return result;
		} catch (error) {
			return rejectWithValue(error.message);
		}
	},
);

export const deleteCustomer = createAsyncThunk(
	'customers/deleteCustomer',
	async (id, { rejectWithValue }) => {
		try {
			await deleteCustomerAPI(id);
			return id;
		} catch (error) {
			return rejectWithValue(error.message);
		}
	},
);

const initialState = {
	data: [],
	loading: false,
	error: null,
	selectedCustomer: null,
	selectedLoading: false,
	selectedError: null,
	filters: {
		search: '',
		sortBy: 'companyName',
		sortOrder: 'asc',
		currentPage: 0,
		pageSize: 10,
	},
};

const customersSlice = createSlice({
	name: 'customers',
	initialState,
	reducers: {
		setSearch: (state, action) => {
			state.filters.search = action.payload;
			state.filters.currentPage = 0;
		},
		setSortBy: (state, action) => {
			state.filters.sortBy = action.payload;
			state.filters.currentPage = 0;
		},
		setSortOrder: (state, action) => {
			state.filters.sortOrder = action.payload;
		},
		setCurrentPage: (state, action) => {
			state.filters.currentPage = action.payload;
		},
		toggleSort: (state, action) => {
			const column = action.payload;
			if (state.filters.sortBy === column) {
				state.filters.sortOrder =
					state.filters.sortOrder === 'asc' ? 'desc' : 'asc';
			} else {
				state.filters.sortBy = column;
				state.filters.sortOrder = 'asc';
			}
			state.filters.currentPage = 0;
		},
		resetFilters: (state) => {
			state.filters = initialState.filters;
		},
		clearSelectedCustomer: (state) => {
			state.selectedCustomer = null;
			state.selectedLoading = false;
			state.selectedError = null;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchCustomers.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchCustomers.fulfilled, (state, action) => {
				state.loading = false;
				state.data = action.payload || [];
			})
			.addCase(fetchCustomers.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			})
			.addCase(fetchCustomerById.pending, (state) => {
				state.selectedLoading = true;
				state.selectedError = null;
			})
			.addCase(fetchCustomerById.fulfilled, (state, action) => {
				state.selectedLoading = false;
				state.selectedCustomer = action.payload;
			})
			.addCase(fetchCustomerById.rejected, (state, action) => {
				state.selectedLoading = false;
				state.selectedError = action.payload;
			})
			.addCase(createCustomer.fulfilled, (state, action) => {
				if (action.payload) {
					state.data.push(action.payload);
				}
			})
			.addCase(updateCustomer.fulfilled, (state, action) => {
				if (!action.payload) return;
				const updatedId = action.payload.id;
				state.data = state.data.map((customer) =>
					customer.id === updatedId ? action.payload : customer,
				);
				if (state.selectedCustomer?.id === updatedId) {
					state.selectedCustomer = action.payload;
				}
			})
			.addCase(deleteCustomer.fulfilled, (state, action) => {
				state.data = state.data.filter((c) => c.id !== action.payload);
			});
	},
});

export const {
	setSearch,
	setSortBy,
	setSortOrder,
	setCurrentPage,
	toggleSort,
	resetFilters,
	clearSelectedCustomer,
} = customersSlice.actions;

export default customersSlice.reducer;
