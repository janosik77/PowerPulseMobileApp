import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlatList, RefreshControl } from 'react-native';
import FilterChips from '../../shared/components/FilterChips';
import theme from '../../theme';
import { STATUS_FILTERS } from './constants/projectStatusFilters';
import { useProjectsList } from './hooks/useProjectsList';
import ProjectCard from './components/list/ProjectCard';
import ProjectsSearchBar from './components/list/ProjectsSearchBar';
import ProjectsEmptyState from './components/list/ProjectsEmptyState';
import ProjectsErrorState from './components/list/ProjectsErrorState';
import AddProjectFab from './components/list/AddProjectFab';
import styles from './styles/projectsScreenStyles';

export default function ProjectsScreen({ navigation }) {
	const {
		isAdmin,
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
	} = useProjectsList();

	return (
		<SafeAreaView style={styles.safe}>
			<ProjectsSearchBar value={search} onChangeText={setSearch} />

			<FilterChips
				tabs={STATUS_FILTERS}
				activeTab={activeFilter}
				onTabChange={setActiveFilter}
			/>

			{error ? (
				<ProjectsErrorState error={error} onRetry={loadProjects} />
			) : (
				<FlatList
					data={filteredProjects}
					keyExtractor={(item) => String(item.id)}
					contentContainerStyle={styles.list}
					refreshControl={
						<RefreshControl
							refreshing={refreshing}
							onRefresh={handleRefresh}
							tintColor={theme.colors.accent}
							colors={[theme.colors.accent]}
						/>
					}
					ListEmptyComponent={<ProjectsEmptyState loading={loading} />}
					renderItem={({ item }) => (
						<ProjectCard
							project={item}
							onPress={() =>
								navigation.navigate('ProjectDetail', { projectId: item.id })
							}
						/>
					)}
				/>
			)}
			{isAdmin && (
				<AddProjectFab
					onPress={() => navigation.navigate('ProjectForm', { mode: 'create' })}
				/>
			)}
		</SafeAreaView>
	);
}
