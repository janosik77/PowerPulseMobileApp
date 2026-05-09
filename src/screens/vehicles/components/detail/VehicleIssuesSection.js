import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import SectionBlock from './SectionBlock';
import EmptyCard from './EmptyCard';
import MetaItem from './MetaItem';
import {
	formatDate,
	getIssueStatusMeta,
	getVehicleIssues,
} from '../../utils/vehicleDetailsHelpers';
import styles from '../../styles/vehicleDetailStyles';

export default function VehicleIssuesSection({
	vehicle,
	issues,
	isAdmin,
	issueStatusUpdating,
	onChangeStatus,
	onOpenNewIssue,
}) {
	const issueList = issues ?? getVehicleIssues(vehicle);

	return (
		<SectionBlock title={`Issue reports (${issueList.length})`}>
			{issueList.length === 0 ? (
				<EmptyCard text='No issue reports for this vehicle.' />
			) : (
				issueList.map((issue) => {
					const { label, color, bg } = getIssueStatusMeta(issue);

					return (
						<View key={issue.id} style={styles.listCard}>
							<View style={styles.listCardRow}>
								<Ionicons
									name='warning-outline'
									size={15}
									color={theme.colors.warning}
									style={styles.rowIcon}
								/>
								<Text
									style={[styles.listCardMain, { flex: 1 }]}
									numberOfLines={2}
								>
									{issue.description || '—'}
								</Text>
								<View style={[styles.issueBadge, { backgroundColor: bg }]}>
									<Text style={[styles.issueBadgeText, { color }]}>
										{label}
									</Text>
								</View>
							</View>
							<View style={styles.listCardMeta}>
								<MetaItem
									icon='person-outline'
									text={issue.reportedByUserFullName ?? '—'}
									label='Reported by'
								/>
								<MetaItem
									icon='calendar-outline'
									text={formatDate(issue.createdAt)}
									label='Date'
								/>
							</View>
							{isAdmin && (
								<TouchableOpacity
									style={styles.changeStatusBtn}
									onPress={() => onChangeStatus(issue)}
									disabled={issueStatusUpdating === issue.id}
								>
									{issueStatusUpdating === issue.id ? (
										<ActivityIndicator
											size='small'
											color={theme.colors.accent}
										/>
									) : (
										<>
											<Ionicons
												name='swap-horizontal-outline'
												size={13}
												color={theme.colors.accent}
											/>
											<Text style={styles.changeStatusBtnText}>
												Change status
											</Text>
										</>
									)}
								</TouchableOpacity>
							)}
						</View>
					);
				})
			)}
			<TouchableOpacity style={styles.addIssueBtn} onPress={onOpenNewIssue}>
				<Ionicons
					name='add-circle-outline'
					size={16}
					color={theme.colors.warning}
				/>
				<Text style={styles.addIssueBtnText}>Report new issue</Text>
			</TouchableOpacity>
		</SectionBlock>
	);
}
