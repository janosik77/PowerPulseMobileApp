import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import { MODULES } from './constants/moreModules';
import { useMoreScreen } from './hooks/useMoreScreen';
import MoreHeader from './components/MoreHeader';
import UserInfoCard from './components/UserInfoCard';
import ModulesList from './components/ModulesList';
import LogoutButton from './components/LogoutButton';
import VersionText from './components/VersionText';
import styles from './styles/moreScreenStyles';

export default function MoreScreen({ navigation }) {
	const {
		user,
		userDisplayName,
		userInitials,
		handleLogout,
		handleOpenModule,
	} = useMoreScreen(navigation);

	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.container}
				showsVerticalScrollIndicator={false}
			>
				<MoreHeader userInitials={userInitials} />

				<UserInfoCard user={user} userDisplayName={userDisplayName} />

				<ModulesList modules={MODULES} onOpenModule={handleOpenModule} />

				<LogoutButton onPress={handleLogout} />

				<VersionText />
			</ScrollView>
		</SafeAreaView>
	);
}
