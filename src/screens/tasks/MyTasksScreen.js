import React from 'react';
import {
	View,
	FlatList,
	RefreshControl,
	ActivityIndicator,
} from 'react-native';
import theme from '../../theme';
import { FILTERS } from './constants/myTaskFilters';
import { useMyTasks } from './hooks/useMyTasks';
import MyTasksFilterChips from './components/list/MyTasksFilterChips';
import MyTaskCard from './components/list/MyTaskCard';
import MyTasksEmptyState from './components/list/MyTasksEmptyState';
import MyTasksErrorBox from './components/list/MyTasksErrorBox';
import AddTaskFab from './components/list/AddTaskFab';
import styles from './styles/myTasksStyles';

export default function MyTasksScreen({ navigation }) {
	const {
		loading,
		refreshing,
		error,
		activeFilter,
		setActiveFilter,
		filteredTasks,
		handleRefresh,
		handleOpenTaskDetail,
		handleCreateTask,
	} = useMyTasks(navigation);

	if (loading) {
		return (
			<View style={styles.center}>
				<ActivityIndicator size='large' color={theme.colors.accent} />
			</View>
		);
	}

	return (
		<View style={styles.container}>
			<MyTasksFilterChips
				filters={FILTERS}
				activeFilter={activeFilter}
				onFilterChange={setActiveFilter}
			/>

			{error && <MyTasksErrorBox error={error} />}

			<AddTaskFab onPress={handleCreateTask} />

			<FlatList
				data={filteredTasks}
				keyExtractor={(item) => String(item.id)}
				contentContainerStyle={
					filteredTasks.length === 0 ? styles.emptyContainer : styles.list
				}
				refreshControl={
					<RefreshControl
						refreshing={refreshing}
						onRefresh={handleRefresh}
						tintColor={theme.colors.accent}
					/>
				}
				renderItem={({ item }) => (
					<MyTaskCard task={item} onPress={() => handleOpenTaskDetail(item)} />
				)}
				ListEmptyComponent={<MyTasksEmptyState activeFilter={activeFilter} />}
			/>
		</View>
	);
}
