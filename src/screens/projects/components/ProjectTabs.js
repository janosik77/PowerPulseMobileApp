import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/projectDetailStyles';
import { getUserEmployeeId } from '../utils/projectDetailsHelpers';
import ProjectTasksTab from '../tabs/tasks/ProjectTasksTab';
import ProjectMaterialsTab from '../tabs/materials/ProjectMaterialsTab';
import ProjectNotesTab from '../tabs/notes/ProjectNotesTab';
import ProjectAttachmentsTab from '../tabs/attachments/ProjectAttachmentsTab';

export const TABS = [
	{ key: 'tasks', label: 'Tasks', icon: 'checkbox-outline' },
	{ key: 'materials', label: 'Materials', icon: 'cube-outline' },
	{ key: 'notes', label: 'Notes', icon: 'document-text-outline' },
	{ key: 'attachments', label: 'Attachments', icon: 'attach-outline' },
];

export default function ProjectTabs({
	activeTab,
	setActiveTab,
	project,
	localTasks,
	localNotes,
	user,
	navigation,
	onTaskStatusChange,
	onTaskDelete,
	onNoteCreate,
	onNoteEdit,
	onNoteDelete,
}) {
	return (
		<>
			<View style={styles.tabBar}>
				{TABS.map((tab) => (
					<TouchableOpacity
						key={tab.key}
						style={[styles.tab, activeTab === tab.key && styles.tabActive]}
						onPress={() => setActiveTab(tab.key)}
					>
						<Text
							style={[
								styles.tabText,
								activeTab === tab.key && styles.tabTextActive,
							]}
						>
							{tab.label}
						</Text>
					</TouchableOpacity>
				))}
			</View>

			<View style={styles.tabContent}>
				{activeTab === 'tasks' && (
					<ProjectTasksTab
						tasks={localTasks}
						user={user}
						navigation={navigation}
						projectId={project.id}
						onStatusChange={onTaskStatusChange}
						onDeleteTask={onTaskDelete}
					/>
				)}
				{activeTab === 'materials' && (
					<ProjectMaterialsTab
						projectId={project.id}
						userId={getUserEmployeeId(user)}
					/>
				)}
				{activeTab === 'notes' && (
					<ProjectNotesTab
						notes={localNotes}
						projectId={project.id}
						user={user}
						onCreate={onNoteCreate}
						onEdit={onNoteEdit}
						onDelete={onNoteDelete}
					/>
				)}
				{activeTab === 'attachments' && (
					<ProjectAttachmentsTab
						attachments={project.attachments}
						projectId={project.id}
						user={user}
					/>
				)}
			</View>
		</>
	);
}
