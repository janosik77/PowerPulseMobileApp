import { useEffect, useRef, useState, useCallback } from 'react';
import { Alert } from 'react-native';
import { useSelector } from 'react-redux';
import {
	getActiveWorkSession,
	startWorkSession,
	stopWorkSession,
} from '../../../services/workSessionService';
import { fetchMyTasksAPI } from '../../../services/taskService';
import { fetchProjectsAPI } from '../../../services/projectService';
import { fetchEmployeeAssignedVehicleAPI } from '../../../services/vehicleService';
import { secondsFromDate } from '../utils/dashboardHelpers';

export function useDashboard() {
	const { user } = useSelector((state) => state.auth);
	const [activeSession, setActiveSession] = useState(null);
	const [elapsed, setElapsed] = useState(0);
	const [tasks, setTasks] = useState([]);
	const [assignedVehicle, setAssignedVehicle] = useState(null);
	const [imageVersion, setImageVersion] = useState(0);
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);
	const [sessionLoading, setSessionLoading] = useState(false);
	const [showPicker, setShowPicker] = useState(false);
	const [projects, setProjects] = useState([]);
	const [projectsLoading, setProjectsLoading] = useState(false);
	const [startingProjectId, setStartingProjectId] = useState(null);
	const timerRef = useRef(null);

	const loadData = useCallback(async () => {
		try {
			const employeeId = user?.employeeId;
			const [session, myTasks, vehicle] = await Promise.allSettled([
				getActiveWorkSession(employeeId),
				fetchMyTasksAPI(),
				fetchEmployeeAssignedVehicleAPI(),
			]);

			if (session.status === 'fulfilled' && session.value) {
				setActiveSession(session.value);
				setElapsed(secondsFromDate(session.value.startedAt));
			} else {
				setActiveSession(null);
				setElapsed(0);
			}

			if (myTasks.status === 'fulfilled') {
				setTasks((myTasks.value || []).slice(0, 5));
			}

			if (vehicle.status === 'fulfilled') {
				setAssignedVehicle(vehicle.value);
				setImageVersion((prev) => prev + 1);
			} else {
				setAssignedVehicle(null);
			}
		} catch {
			// ignore — error states handled per section
		} finally {
			setLoading(false);
			setRefreshing(false);
		}
	}, [user?.employeeId]);

	useEffect(() => {
		loadData();
	}, [loadData]);

	useEffect(() => {
		if (activeSession) {
			timerRef.current = setInterval(() => {
				setElapsed(secondsFromDate(activeSession.startedAt));
			}, 1000);
		} else {
			clearInterval(timerRef.current);
		}

		return () => clearInterval(timerRef.current);
	}, [activeSession]);

	const openProjectPicker = useCallback(async () => {
		setProjectsLoading(true);
		setShowPicker(true);
		try {
			const data = await fetchProjectsAPI();
			const active = (data || []).filter(
				(p) => p.status !== 3 && p.status !== 4,
			);
			setProjects(active);
		} catch {
			setProjects([]);
		} finally {
			setProjectsLoading(false);
		}
	}, []);

	const handleSelectProject = useCallback(
		async (project) => {
			const employeeId = user?.employeeId;
			if (!employeeId) {
				Alert.alert('Error', 'Missing employee ID. Please sign in again.');
				return;
			}

			setStartingProjectId(project.id);
			try {
				await startWorkSession({ projectId: project.id, employeeId });
				setShowPicker(false);
				await loadData();
			} catch (e) {
				Alert.alert('Error', e.message || 'Failed to start session.');
			} finally {
				setStartingProjectId(null);
			}
		},
		[loadData, user?.employeeId],
	);

	const handleStopSession = useCallback(() => {
		Alert.alert(
			'End Session',
			'Are you sure you want to end the active work session?',
			[
				{ text: 'Cancel', style: 'cancel' },
				{
					text: 'End',
					style: 'destructive',
					onPress: async () => {
						setSessionLoading(true);
						try {
							await stopWorkSession(activeSession.id);
							setActiveSession(null);
							setElapsed(0);
						} catch {
							Alert.alert('Error', 'Failed to end session.');
						} finally {
							setSessionLoading(false);
						}
					},
				},
			],
		);
	}, [activeSession]);

	const onRefresh = useCallback(() => {
		setRefreshing(true);
		loadData();
	}, [loadData]);

	return {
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
		loadData,
		openProjectPicker,
		handleSelectProject,
		handleStopSession,
		onRefresh,
		setShowPicker,
	};
}
