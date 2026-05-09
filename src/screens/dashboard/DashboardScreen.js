import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
	View,
	Text,
	ScrollView,
	RefreshControl,
	ActivityIndicator,
} from 'react-native';
import theme from '../../theme';
import { useDashboard } from './hooks/useDashboard';
import { getDisplayName, getGreeting } from './utils/dashboardHelpers';
import DashboardHeader from './components/DashboardHeader';
import ActiveSessionCard from './components/ActiveSessionCard';
import NoSessionCard from './components/NoSessionCard';
import AssignedVehicleCard from './components/AssignedVehicleCard';
import TasksPreviewSection from './components/TasksPreviewSection';
import QuickAccessSection from './components/QuickAccessSection';
import ProjectPickerModal from './components/ProjectPickerModal';
import styles from './styles/dashboardStyles';

export default function DashboardScreen({ navigation }) {
	const {
		user,
		activeSession,
		elapsed,
		tasks,
		assignedVehicle,
		imageVersion,
		loading,
		refreshing,
		sessionLoading,
		showPicker,
		projects,
		projectsLoading,
		startingProjectId,
		openProjectPicker,
		handleSelectProject,
		handleStopSession,
		onRefresh,
		setShowPicker,
	} = useDashboard();

	const displayName = getDisplayName(user);
	const greeting = getGreeting();

	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.container}
				showsVerticalScrollIndicator={false}
				refreshControl={
					<RefreshControl
						refreshing={refreshing}
						onRefresh={onRefresh}
						tintColor={theme.colors.accent}
						colors={[theme.colors.accent]}
					/>
				}
			>
				<DashboardHeader greeting={greeting} displayName={displayName} />

				{loading ? (
					<View style={styles.sessionCard}>
						<Text style={styles.sessionLoadingText}>Loading session...</Text>
					</View>
				) : activeSession ? (
					<ActiveSessionCard
						session={activeSession}
						elapsed={elapsed}
						onStop={handleStopSession}
						stopping={sessionLoading}
						onGoToProject={() =>
							navigation.navigate('ProjectsTab', {
								screen: 'ProjectDetail',
								params: { projectId: activeSession.projectId },
							})
						}
					/>
				) : (
					<NoSessionCard onStartPress={openProjectPicker} />
				)}

				{assignedVehicle && (
					<AssignedVehicleCard
						vehicle={assignedVehicle}
						imageVersion={imageVersion}
						onPress={() =>
							navigation.navigate('VehicleDetail', {
								vehicleId: assignedVehicle.id,
							})
						}
					/>
				)}

				<TasksPreviewSection
					tasks={tasks}
					onViewAll={() =>
						navigation.navigate('MyTasksTab', { screen: 'MyTasksList' })
					}
					onTaskPress={(task) =>
						navigation.navigate('MyTasksTab', {
							screen: 'TaskDetail',
							params: { taskId: task.id },
						})
					}
				/>

				<QuickAccessSection
					onProjectsPress={() => navigation.navigate('ProjectsTab')}
					onWorkSessionsPress={() =>
						navigation.navigate('MoreTab', { screen: 'WorkSessionsList' })
					}
					onKnowledgeBasePress={() =>
						navigation.navigate('MoreTab', { screen: 'KnowledgeBase' })
					}
				/>
			</ScrollView>

			<ProjectPickerModal
				visible={showPicker}
				onRequestClose={() => setShowPicker(false)}
				projectsLoading={projectsLoading}
				projects={projects}
				startingProjectId={startingProjectId}
				onSelectProject={handleSelectProject}
			/>
		</SafeAreaView>
	);
}
