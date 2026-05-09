import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loginAPI, fetchCurrentUserAPI } from '../../services/api';
import * as SecureStore from 'expo-secure-store';

export const login = createAsyncThunk(
	'auth/login',
	async (credentials, { rejectWithValue }) => {
		try {
			const data = await loginAPI(credentials);
			await SecureStore.setItemAsync('token', data.token);
			await SecureStore.setItemAsync('user', JSON.stringify(data.user));
			return data;
		} catch (error) {
			return rejectWithValue(error.message || 'Błąd logowania');
		}
	},
);

export const fetchCurrentUser = createAsyncThunk(
	'auth/fetchCurrentUser',
	async (_, { rejectWithValue }) => {
		try {
			const data = await fetchCurrentUserAPI();
			if (data) {
				await SecureStore.setItemAsync('user', JSON.stringify(data));
			}
			return data;
		} catch (error) {
			return rejectWithValue(error.message);
		}
	},
);

export const performLogout = createAsyncThunk(
	'auth/performLogout',
	async (_, { rejectWithValue }) => {
		try {
			await SecureStore.deleteItemAsync('token');
			await SecureStore.deleteItemAsync('user');
			return;
		} catch (error) {
			return rejectWithValue(error.message || 'Logout failed');
		}
	},
);

const authSlice = createSlice({
	name: 'auth',
	initialState: {
		token: null,
		user: null,
		loading: false,
		error: null,
	},
	reducers: {
		clearError(state) {
			state.error = null;
		},
		logout(state) {
			state.token = null;
			state.user = null;
			state.error = null;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(login.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(login.fulfilled, (state, action) => {
				state.loading = false;
				state.token = action.payload.token;
				state.user = action.payload.user;
			})
			.addCase(login.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload || 'Błąd logowania';
			})
			.addCase(fetchCurrentUser.fulfilled, (state, action) => {
				state.user = action.payload;
			});
		builder.addCase(performLogout.fulfilled, (state) => {
			state.token = null;
			state.user = null;
			state.error = null;
		});
	},
});

export const { clearError, logout } = authSlice.actions;
export default authSlice.reducer;
