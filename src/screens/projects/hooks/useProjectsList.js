import { useState, useMemo, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import { fetchProjects } from '../../../app/store/projects';
import { filterProjects } from '../utils/projectsListFilters';

export function useProjectsList() {
	const dispatch = useDispatch();
	const { user } = useSelector((state) => state.auth);
	const {
		data: projects,
		loading,
		error,
	} = useSelector((state) => state.projects);

	const isAdmin =
		user?.roleId === 1 ||
		user?.role?.toUpperCase() === 'ADMIN' ||
		user?.roleName?.toUpperCase() === 'ADMIN';

	const [search, setSearch] = useState('');
	const [activeFilter, setActiveFilter] = useState('all');
	const [refreshing, setRefreshing] = useState(false);

	const loadProjects = useCallback(() => {
		dispatch(fetchProjects());
	}, [dispatch]);

	const handleRefresh = useCallback(async () => {
		setRefreshing(true);
		await dispatch(fetchProjects());
		setRefreshing(false);
	}, [dispatch]);

	useFocusEffect(
		useCallback(() => {
			loadProjects();
		}, [loadProjects]),
	);

	const filteredProjects = useMemo(
		() => filterProjects(projects, search, activeFilter),
		[projects, search, activeFilter],
	);

	return {
		user,
		isAdmin,
		projects,
		loading,
		error,
		search,
		setSearch,
		activeFilter,
		setActiveFilter,
		refreshing,
		filteredProjects,
		loadProjects,
		handleRefresh,
	};
}
