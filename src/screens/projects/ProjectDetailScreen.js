import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import ProjectHeader from './components/ProjectHeader';
import BasicInfoCard from './components/BasicInfoCard';
import ProjectTabs from './components/ProjectTabs';
import AdminBar from './components/AdminBar';
import { formatAddress, isAdmin } from './utils/projectDetailsHelpers';
import { useProjectDetails } from './hooks/useProjectDetails';
import styles from './styles/projectDetailStyles';
import theme from '../../theme';

export default function ProjectDetailScreen({ route, navigation }) {
	const { projectId } = route.params ?? {};
	const { user } = useSelector((state) => state.auth);
	const {
		project,
		localTasks,
		localNotes,
		activeTab,
		loading,
		error,
		setActiveTab,
		handleTaskStatusChange,
		handleTaskDelete,
		handleNoteCreate,
		handleNoteEdit,
		handleNoteDelete,
		handleDeleteProject,
	} = useProjectDetails({ projectId, navigation });

	if (loading) {
		return (
			<View style={styles.center}>
				<ActivityIndicator color={theme.colors.accent} size='large' />
			</View>
		);
	}

	if (error || !project) {
		return (
			<View style={styles.center}>
				<Ionicons
					name='alert-circle-outline'
					size={40}
					color={theme.colors.danger}
				/>
				<Text style={styles.errorText}>{error ?? 'Project not found'}</Text>
			</View>
		);
	}

	const addressLabel = formatAddress(project.address);

	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.container}
				keyboardShouldPersistTaps='handled'
				showsVerticalScrollIndicator={false}
			>
				<ProjectHeader project={project} />
				<BasicInfoCard project={project} addressLabel={addressLabel} />
				<ProjectTabs
					activeTab={activeTab}
					setActiveTab={setActiveTab}
					project={project}
					localTasks={localTasks}
					localNotes={localNotes}
					user={user}
					navigation={navigation}
					onTaskStatusChange={handleTaskStatusChange}
					onTaskDelete={handleTaskDelete}
					onNoteCreate={handleNoteCreate}
					onNoteEdit={handleNoteEdit}
					onNoteDelete={handleNoteDelete}
				/>
			</ScrollView>

			{isAdmin(user) && (
				<AdminBar
					onEdit={() =>
						navigation.navigate('ProjectForm', {
							mode: 'edit',
							projectId: project.id,
						})
					}
					onDelete={handleDeleteProject}
				/>
			)}
		</SafeAreaView>
	);
}
