import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import styles from '../styles/dashboardStyles';
import { formatDuration } from '../utils/dashboardHelpers';

export default function ActiveSessionCard({
	session,
	elapsed,
	onStop,
	stopping,
	onGoToProject,
}) {
	return (
		<View style={[styles.sessionCard, styles.sessionCardActive]}>
			<View style={styles.sessionStatusRow}>
				<View style={styles.runningDot} />
				<Text style={styles.runningLabel}>Active session</Text>
			</View>

			<Text style={styles.timer}>{formatDuration(elapsed)}</Text>

			<View style={styles.sessionMeta}>
				<Ionicons
					name='briefcase-outline'
					size={14}
					color={theme.colors.muted}
				/>
				<Text style={styles.sessionMetaText} numberOfLines={1}>
					{session.projectName ??
						session.project?.name ??
						`Project #${session.projectId}`}
				</Text>
			</View>
			{session.startedAt && (
				<View style={styles.sessionMeta}>
					<Ionicons name='time-outline' size={14} color={theme.colors.muted} />
					<Text style={styles.sessionMetaText}>
						Started:{' '}
						{new Date(session.startedAt).toLocaleTimeString('en-US', {
							hour: '2-digit',
							minute: '2-digit',
						})}
					</Text>
				</View>
			)}

			<TouchableOpacity
				style={[styles.stopBtn, stopping && styles.stopBtnDisabled]}
				onPress={onStop}
				disabled={stopping}
				activeOpacity={0.8}
			>
				<Ionicons name='stop-circle-outline' size={18} color='#fff' />
				<Text style={styles.stopBtnText}>
					{stopping ? 'Ending...' : 'End Session'}
				</Text>
			</TouchableOpacity>

			{session.projectId && (
				<TouchableOpacity style={styles.goToProjectBtn} onPress={onGoToProject}>
					<Text style={styles.goToProjectText}>Go to project</Text>
					<Ionicons
						name='arrow-forward'
						size={14}
						color={theme.colors.accent}
					/>
				</TouchableOpacity>
			)}
		</View>
	);
}
