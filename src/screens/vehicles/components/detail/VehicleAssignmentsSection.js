import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import SectionBlock from './SectionBlock';
import EmptyCard from './EmptyCard';
import MetaItem from './MetaItem';
import {
	formatDate,
	getVehicleAssignments,
} from '../../utils/vehicleDetailsHelpers';
import styles from '../../styles/vehicleDetailStyles';

export default function VehicleAssignmentsSection({
	vehicle,
	assignments,
	returningId,
	canReturnAssignment,
	onReturn,
}) {
	const assignmentList = assignments ?? getVehicleAssignments(vehicle);

	return (
		<SectionBlock title={`Assignments (${assignmentList.length})`}>
			{assignmentList.length === 0 ? (
				<EmptyCard text='No assignments for this vehicle.' />
			) : (
				assignmentList.map((assignment) => (
					<View
						key={assignment.id ?? assignment.employeeId}
						style={styles.listCard}
					>
						<View style={styles.listCardRow}>
							<Ionicons
								name='person-outline'
								size={15}
								color={theme.colors.accent}
								style={styles.rowIcon}
							/>
							<Text style={styles.listCardMain}>
								{assignment.employeeFullName ??
									`Employee #${assignment.employeeId}`}
							</Text>
							{assignment.isActive && (
								<View
									style={[
										styles.activeBadge,
										{ backgroundColor: theme.colors.successBg },
									]}
								>
									<Text
										style={[
											styles.activeBadgeText,
											{ color: theme.colors.success },
										]}
									>
										Active
									</Text>
								</View>
							)}
						</View>
						<View style={styles.listCardMeta}>
							<MetaItem
								icon='time-outline'
								text={formatDate(assignment.assignedAt)}
								label='Assigned'
							/>
							<MetaItem
								icon='log-out-outline'
								text={formatDate(assignment.returnedAt)}
								label='Returned'
							/>
						</View>
						{!assignment.returnedAt &&
							(!canReturnAssignment || canReturnAssignment(assignment)) && (
								<TouchableOpacity
									style={styles.returnBtn}
									onPress={() => onReturn(assignment)}
									disabled={returningId === assignment.id}
								>
									{returningId === assignment.id ? (
										<ActivityIndicator size='small' color='#fff' />
									) : (
										<>
											<Ionicons
												name='arrow-undo-outline'
												size={14}
												color='#fff'
											/>
											<Text style={styles.returnBtnText}>Return vehicle</Text>
										</>
									)}
								</TouchableOpacity>
							)}
					</View>
				))
			)}
		</SectionBlock>
	);
}
