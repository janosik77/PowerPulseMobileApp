import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import WORK_SESSION_STATUS_MAP from '../../constants/workSessionStatusMap';
import {
	calcDuration,
	formatDateTime,
	getSessionProjectName,
} from '../../utils/workSessionsListHelpers';
import styles from '../../styles/workSessionsScreenStyles';

export default function WorkSessionCard({ session, onPress }) {
	const status = WORK_SESSION_STATUS_MAP[session.status] ?? {
		label: 'Unknown',
		color: theme.colors.muted,
	};

	return (
		<TouchableOpacity
			style={styles.card}
			onPress={onPress}
			activeOpacity={0.75}
		>
			<View style={styles.cardHeader}>
				<Text style={styles.projectName} numberOfLines={1}>
					{getSessionProjectName(session)}
				</Text>
				<View
					style={[styles.statusBadge, { backgroundColor: status.color + '22' }]}
				>
					<Text style={[styles.statusText, { color: status.color }]}>
						{status.label}
					</Text>
				</View>
			</View>
			{session.employeeName && (
				<View style={styles.metaRow}>
					<Ionicons
						name='person-outline'
						size={13}
						color={theme.colors.muted}
					/>
					<Text style={styles.metaText}>{session.employeeName}</Text>
				</View>
			)}
			<View style={styles.metaRow}>
				<Ionicons name='play-outline' size={13} color={theme.colors.muted} />
				<Text style={styles.metaText}>{formatDateTime(session.startedAt)}</Text>
			</View>
			<View style={styles.metaRow}>
				<Ionicons name='time-outline' size={13} color={theme.colors.muted} />
				<Text style={styles.metaText}>
					{calcDuration(session.startedAt, session.endedAt)}
				</Text>
			</View>
		</TouchableOpacity>
	);
}
