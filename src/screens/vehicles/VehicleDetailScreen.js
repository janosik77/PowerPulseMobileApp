import React from 'react';
import {
	View,
	Text,
	ScrollView,
	ActivityIndicator,
	RefreshControl,
	TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../theme';
import styles from './styles/vehicleDetailStyles';
import useVehicleDetails from './hooks/useVehicleDetails';
import VehicleHero from './components/detail/VehicleHero';
import VehicleDetailsSection from './components/detail/VehicleDetailsSection';
import VehicleMileageSection from './components/detail/VehicleMileageSection';
import VehicleAssignmentsSection from './components/detail/VehicleAssignmentsSection';
import VehicleIssuesSection from './components/detail/VehicleIssuesSection';
import VehicleAdminBar from './components/detail/VehicleAdminBar';
import IssueReportSheet from './components/detail/IssueReportSheet';
import AssignVehicleSheet from './components/detail/AssignVehicleSheet';

export default function VehicleDetailScreen({ route, navigation }) {
	const { vehicleId } = route.params ?? {};
	const {
		isAdmin,
		vehicle,
		loading,
		refreshing,
		error,
		returningId,
		showIssueSheet,
		issueDesc,
		issueSubmitting,
		issueStatusUpdating,
		showAssignSheet,
		assignEmployees,
		assignEmployeeId,
		assignNote,
		assignSubmitting,
		load,
		onRefresh,
		handleReturnVehicle,
		canReturnAssignment,
		handleChangeIssueStatus,
		handleSubmitIssue,
		handleDelete,
		openAssignSheet,
		handleAssign,
		setShowIssueSheet,
		setIssueDesc,
		setShowAssignSheet,
		setAssignEmployeeId,
		setAssignNote,
	} = useVehicleDetails({ vehicleId, navigation });

	if (loading) {
		return (
			<View style={styles.center}>
				<ActivityIndicator color={theme.colors.accent} size='large' />
			</View>
		);
	}

	if (error || !vehicle) {
		return (
			<View style={styles.center}>
				<Ionicons
					name='alert-circle-outline'
					size={40}
					color={theme.colors.danger}
				/>
				<Text style={styles.errorText}>{error ?? 'Vehicle not found'}</Text>
				<TouchableOpacity style={styles.retryBtn} onPress={load}>
					<Text style={styles.retryText}>Try again</Text>
				</TouchableOpacity>
			</View>
		);
	}

	const assignments = vehicle?.assignments ?? vehicle?.assignmens ?? [];
	const issues = vehicle?.issues ?? [];
	const hasActiveAssignment = assignments.some(
		(assignment) => !assignment.returnedAt,
	);

	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				contentContainerStyle={styles.container}
				refreshControl={
					<RefreshControl
						refreshing={refreshing}
						onRefresh={onRefresh}
						tintColor={theme.colors.accent}
						colors={[theme.colors.accent]}
					/>
				}
			>
				<VehicleHero vehicle={vehicle} />
				<VehicleDetailsSection vehicle={vehicle} />
				<VehicleMileageSection vehicle={vehicle} />
				<VehicleAssignmentsSection
					vehicle={vehicle}
					assignments={assignments}
					returningId={returningId}
					canReturnAssignment={canReturnAssignment}
					onReturn={handleReturnVehicle}
				/>
				<VehicleIssuesSection
					vehicle={vehicle}
					issues={issues}
					isAdmin={isAdmin}
					issueStatusUpdating={issueStatusUpdating}
					onChangeStatus={handleChangeIssueStatus}
					onOpenNewIssue={() => {
						setIssueDesc('');
						setShowIssueSheet(true);
					}}
				/>
			</ScrollView>

			<VehicleAdminBar
				isAdmin={isAdmin}
				hasActiveAssignment={hasActiveAssignment}
				onEdit={() =>
					navigation.navigate('VehicleForm', { mode: 'edit', vehicle })
				}
				onAssign={openAssignSheet}
				onDelete={handleDelete}
			/>
			<IssueReportSheet
				visible={showIssueSheet}
				onClose={() => setShowIssueSheet(false)}
				issueDesc={issueDesc}
				setIssueDesc={setIssueDesc}
				onSubmit={handleSubmitIssue}
				submitting={issueSubmitting}
			/>
			<AssignVehicleSheet
				visible={showAssignSheet}
				onClose={() => setShowAssignSheet(false)}
				assignEmployees={assignEmployees}
				assignEmployeeId={assignEmployeeId}
				setAssignEmployeeId={setAssignEmployeeId}
				assignNote={assignNote}
				setAssignNote={setAssignNote}
				onSubmit={handleAssign}
				submitting={assignSubmitting}
			/>
		</SafeAreaView>
	);
}
