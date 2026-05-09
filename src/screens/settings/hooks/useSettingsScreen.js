import { useCallback, useMemo } from 'react';
import { Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../../app/store/auth';
import { getUserDisplayName } from '../utils/settingsHelpers';

export function useSettingsScreen() {
	const dispatch = useDispatch();
	const { user } = useSelector((state) => state.auth);

	const handleLogout = useCallback(() => {
		Alert.alert('Log Out', 'Are you sure you want to log out?', [
			{ text: 'Cancel', style: 'cancel' },
			{
				text: 'Log Out',
				style: 'destructive',
				onPress: () => dispatch(logout()),
			},
		]);
	}, [dispatch]);

	const displayName = useMemo(() => getUserDisplayName(user), [user]);

	return {
		user,
		displayName,
		handleLogout,
	};
}
