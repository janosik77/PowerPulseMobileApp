import React from 'react';
import { View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import { resolveMediaUrl } from '../../../services/api';
import {
	PROJECT_STATUS,
	PROJECT_STATUS_LABELS,
	PROJECT_STATUS_COLORS,
	getEnumLabel,
	getEnumColor,
} from '../../../shared/utils/enums';
import styles from '../styles/projectDetailStyles';

export default function ProjectHeader({ project }) {
	const statusLabel = getEnumLabel(
		project.status,
		PROJECT_STATUS,
		PROJECT_STATUS_LABELS,
	);
	const { color: statusColor, bg: statusBg } = getEnumColor(
		project.status,
		PROJECT_STATUS,
		PROJECT_STATUS_COLORS,
	);
	const avatarUrl = resolveMediaUrl(project.avatarUrl);

	return (
		<View style={styles.projectHeader}>
			<View style={styles.heroRow}>
				<View style={styles.avatarWrap}>
					{avatarUrl ? (
						<Image source={{ uri: avatarUrl }} style={styles.avatar} />
					) : (
						<Text style={styles.avatarInitials}>
							{(project.name ?? 'P').charAt(0).toUpperCase()}
						</Text>
					)}
				</View>
				<View style={styles.heroRight}>
					<Text style={styles.projectName}>{project.name}</Text>
					<View style={[styles.statusBadge, { backgroundColor: statusBg }]}>
						<Text style={[styles.statusText, { color: statusColor }]}>
							{statusLabel}
						</Text>
					</View>
				</View>
			</View>
			{project.code && <Text style={styles.projectCode}># {project.code}</Text>}
			{project.customerName && (
				<View style={styles.metaRow}>
					<Ionicons
						name='person-outline'
						size={14}
						color={theme.colors.muted}
					/>
					<Text style={styles.metaText}>{project.customerName}</Text>
				</View>
			)}
		</View>
	);
}
