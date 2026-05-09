import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchProjectsAPI } from '../../services/projectService';

export const fetchProjects = createAsyncThunk(
	'projects/fetchProjects',
	async (_, { rejectWithValue }) => {
		try {
			const data = await fetchProjectsAPI();
			if (Array.isArray(data)) return data;
			if (Array.isArray(data?.value)) return data.value;
			return [];
		} catch (e) {
			return rejectWithValue(e.message);
		}
	},
);

const projectsSlice = createSlice({
	name: 'projects',
	initialState: {
		data: [],
		loading: false,
		error: null,
	},
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchProjects.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchProjects.fulfilled, (state, action) => {
				state.loading = false;
				state.data = action.payload;
			})
			.addCase(fetchProjects.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			});
	},
});

export default projectsSlice.reducer;
