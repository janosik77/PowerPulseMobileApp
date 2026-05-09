import { useCallback, useState } from 'react';
import { useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import {
	fetchAllWorkSessionsAPI,
	fetchUserWorkSessionsAPI,
} from '../../../services/workSessionService';
import { isAdminUser } from '../utils/workSessionsListHelpers';

export default function useWorkSessionsList({ navigation }) {
	const { user } = useSelector((state) => state.auth);
	const isAdmin = isAdminUser(user);

	const [sessions, setSessions] = useState([]);
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);
	const [error, setError] = useState(null);

	const loadSessions = useCallback(async () => {
		try {
			setError(null);
			let data;
			if (isAdmin) {
				data = await fetchAllWorkSessionsAPI();
			} else if (user?.employeeId) {
				data = await fetchUserWorkSessionsAPI(user.employeeId);
			} else {
				data = [];
			}
			setSessions(data || []);
		} catch (e) {
			setError(e.message);
		} finally {
			setLoading(false);
			setRefreshing(false);
		}
	}, [isAdmin, user?.employeeId]);

	useFocusEffect(
		useCallback(() => {
			loadSessions();
		}, [loadSessions]),
	);

	const onRefresh = useCallback(() => {
		setRefreshing(true);
		loadSessions();
	}, [loadSessions]);

	const handleOpenWorkSessionDetail = useCallback(
		(item) => {
			navigation.navigate('WorkSessionDetail', { sessionId: item.id });
		},
		[navigation],
	);

	const handleCreateWorkSession = useCallback(() => {
		navigation.navigate('WorkSessionForm');
	}, [navigation]);

	return {
		user,
		isAdmin,
		sessions,
		loading,
		refreshing,
		error,
		loadSessions,
		onRefresh,
		handleOpenWorkSessionDetail,
		handleCreateWorkSession,
	};
}
