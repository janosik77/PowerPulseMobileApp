import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlatList, RefreshControl } from 'react-native';
import theme from '../../theme';
import useWorkSessionsList from './hooks/useWorkSessionsList';
import WorkSessionCard from './components/list/WorkSessionCard';
import WorkSessionsEmptyState from './components/list/WorkSessionsEmptyState';
import WorkSessionsErrorState from './components/list/WorkSessionsErrorState';
import AddWorkSessionFab from './components/list/AddWorkSessionFab';
import styles from './styles/workSessionsScreenStyles';

export default function WorkSessionsScreen({ navigation }) {
	const {
		sessions,
		loading,
		refreshing,
		error,
		loadSessions,
		onRefresh,
		handleOpenWorkSessionDetail,
		handleCreateWorkSession,
	} = useWorkSessionsList({ navigation });

	return (
		<SafeAreaView style={styles.safe}>
			{error ? (
				<WorkSessionsErrorState error={error} onRetry={loadSessions} />
			) : (
				<FlatList
					data={sessions}
					keyExtractor={(item) => String(item.id)}
					contentContainerStyle={styles.list}
					refreshControl={
						<RefreshControl
							refreshing={refreshing}
							onRefresh={onRefresh}
							tintColor={theme.colors.accent}
							colors={[theme.colors.accent]}
						/>
					}
					ListEmptyComponent={<WorkSessionsEmptyState loading={loading} />}
					renderItem={({ item }) => (
						<WorkSessionCard
							session={item}
							onPress={() => handleOpenWorkSessionDetail(item)}
						/>
					)}
				/>
			)}

			<AddWorkSessionFab onPress={handleCreateWorkSession} />
		</SafeAreaView>
	);
}
