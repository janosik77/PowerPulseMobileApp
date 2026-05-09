import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import theme from '../theme';
import {
	DrawerContentScrollView,
	DrawerItemList,
} from '@react-navigation/drawer';
import { useDispatch, useSelector } from 'react-redux';
import { performLogout } from '../app/store/auth';

export default function DrawerContent(props) {
	const dispatch = useDispatch();
	const user = useSelector((state) => state.auth.user);

	const handleLogout = () => {
		dispatch(performLogout());
		props.navigation.closeDrawer();
	};

	return (
		<DrawerContentScrollView
			{...props}
			contentContainerStyle={styles.container}
		>
			<View style={styles.header}>
				<Text style={styles.name}>{user?.name ?? user?.login ?? 'User'}</Text>
				{user?.email ? <Text style={styles.email}>{user.email}</Text> : null}
			</View>

			<View style={styles.items}>
				<DrawerItemList {...props} />
			</View>

			<View style={styles.footer}>
				<TouchableOpacity style={styles.logout} onPress={handleLogout}>
					<Text style={styles.logoutText}>Logout</Text>
				</TouchableOpacity>
			</View>
		</DrawerContentScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'space-between',
		backgroundColor: theme.colors.surface,
	},
	header: {
		padding: 16,
		borderBottomWidth: 1,
		borderColor: theme.colors.border,
		backgroundColor: theme.colors.brand,
	},
	name: { fontSize: 18, fontWeight: '600', color: theme.colors.text },
	email: { fontSize: 14, color: theme.colors.textSecondary, marginTop: 4 },
	items: { flex: 1 },
	footer: { padding: 16 },
	logout: {
		paddingVertical: 12,
		alignItems: 'center',
		backgroundColor: theme.colors.accent,
		borderRadius: 6,
	},
	logoutText: { color: theme.colors.text, fontWeight: '600' },
});
