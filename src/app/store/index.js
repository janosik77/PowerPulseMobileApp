import { configureStore } from '@reduxjs/toolkit';
import authReducer from './auth';
import customersReducer from './customers';
import projectsReducer from './projects';

const store = configureStore({
	reducer: {
		auth: authReducer,
		customers: customersReducer,
		projects: projectsReducer,
	},
});

export default store;
