import { useState, useCallback } from 'react';
import { Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import {
	fetchProjectByIdAPI,
	deleteProjectAPI,
} from '../../../services/projectService';
import { deleteProjectTaskAPI } from '../../../services/taskService';

export function useProjectDetails({ projectId, navigation }) {
	const [project, setProject] = useState(null);
	const [localTasks, setLocalTasks] = useState([]);
	const [localNotes, setLocalNotes] = useState([]);
	const [activeTab, setActiveTab] = useState('tasks');
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const loadProject = useCallback(() => {
		if (!projectId) {
			setLoading(false);
			return;
		}
		setLoading(true);
		setError(null);
		fetchProjectByIdAPI(projectId)
			.then((data) => {
				setProject(data);
				setLocalTasks(data.tasks ?? []);
				setLocalNotes(data.notes ?? []);
			})
			.catch((e) => setError(e.message))
			.finally(() => setLoading(false));
	}, [projectId]);

	useFocusEffect(loadProject);

	const handleTaskStatusChange = useCallback((taskId, newStatus) => {
		setLocalTasks((prev) =>
			prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)),
		);
	}, []);

	const handleTaskDelete = useCallback((taskId) => {
		Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
			{ text: 'Cancel', style: 'cancel' },
			{
				text: 'Delete',
				style: 'destructive',
				onPress: async () => {
					try {
						await deleteProjectTaskAPI(taskId);
						setLocalTasks((prev) => prev.filter((t) => t.id !== taskId));
					} catch (e) {
						Alert.alert('Error', e.message);
					}
				},
			},
		]);
	}, []);

	const handleNoteEdit = useCallback((noteId, updatedData) => {
		setLocalNotes((prev) =>
			prev.map((n) => (n.id === noteId ? { ...n, ...updatedData } : n)),
		);
	}, []);

	const handleNoteDelete = useCallback((noteId) => {
		setLocalNotes((prev) => prev.filter((n) => n.id !== noteId));
	}, []);

	const handleNoteCreate = useCallback((newNote) => {
		if (!newNote) return;
		setLocalNotes((prev) => [newNote, ...prev]);
	}, []);

	const handleDeleteProject = useCallback(() => {
		Alert.alert(
			'Delete Project',
			`Are you sure you want to delete project "${project?.name}"? This action cannot be undone.`,
			[
				{ text: 'Cancel', style: 'cancel' },
				{
					text: 'Delete',
					style: 'destructive',
					onPress: async () => {
						try {
							await deleteProjectAPI(project.id);
							navigation.goBack();
						} catch (e) {
							Alert.alert('Error', e.message);
						}
					},
				},
			],
		);
	}, [navigation, project]);

	return {
		project,
		localTasks,
		localNotes,
		activeTab,
		loading,
		error,
		setActiveTab,
		loadProject,
		handleTaskStatusChange,
		handleTaskDelete,
		handleNoteCreate,
		handleNoteEdit,
		handleNoteDelete,
		handleDeleteProject,
	};
}
