import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import { API_BASE_URL } from '../../services/api';
import { useSettingsScreen } from './hooks/useSettingsScreen';
import SettingsUserCard from './components/SettingsUserCard';
import SettingsSection from './components/SettingsSection';
import InfoRow from './components/InfoRow';
import LogoutButton from './components/LogoutButton';
import styles from './styles/settingsScreenStyles';

export default function SettingsScreen({ navigation }) {
	const { user, displayName, handleLogout } = useSettingsScreen();

	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.container}
				showsVerticalScrollIndicator={false}
			>
				<SettingsUserCard user={user} displayName={displayName} />

				<SettingsSection title='Informacje o aplikacji'>
					<InfoRow icon='server-outline' label='API' value={API_BASE_URL} />
					<InfoRow
						icon='phone-portrait-outline'
						label='App'
						value='PowerPulse Mobile'
					/>
				</SettingsSection>

				<SettingsSection title='Konto'>
					{user?.employeeId != null && (
						<InfoRow
							icon='id-card-outline'
							label='Employee ID'
							value={String(user.employeeId)}
						/>
					)}
					{user?.id != null && (
						<InfoRow
							icon='person-outline'
							label='User ID'
							value={String(user.id ?? user.userId)}
						/>
					)}
				</SettingsSection>

				<LogoutButton onPress={handleLogout} />
			</ScrollView>
		</SafeAreaView>
	);
}
