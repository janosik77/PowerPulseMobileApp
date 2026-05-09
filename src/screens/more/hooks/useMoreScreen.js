import { useCallback, useMemo } from 'react';
import { Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { performLogout } from '../../../app/store/auth';
import { getUserDisplayName, getUserInitials } from '../utils/moreHelpers';

export function useMoreScreen(navigation) {
	const dispatch = useDispatch();
	const { user } = useSelector((state) => state.auth);

	const handleLogout = useCallback(() => {
		Alert.alert('Log Out', 'Are you sure you want to log out?', [
			{ text: 'Cancel', style: 'cancel' },
			{
				text: 'Log Out',
				style: 'destructive',
				onPress: () => dispatch(performLogout()),
			},
		]);
	}, [dispatch]);

	const handleOpenModule = useCallback(
		(moduleKey) => {
			navigation.navigate(moduleKey);
		},
		[navigation],
	);

	const userDisplayName = useMemo(() => getUserDisplayName(user), [user]);
	const userInitials = useMemo(
		() => getUserInitials(userDisplayName),
		[userDisplayName],
	);

	return {
		user,
		userDisplayName,
		userInitials,
		handleLogout,
		handleOpenModule,
	};
}
