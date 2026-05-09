import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
	PROJECT_STATUS,
	PROJECT_STATUS_LABELS,
	PROJECT_STATUS_COLORS,
	getEnumLabel,
	getEnumColor,
} from '../../../../shared/utils/enums';
import theme from '../../../../theme';
import styles from '../../styles/projectsScreenStyles';

export default function ProjectCard({ project, onPress }) {
	const label = getEnumLabel(
		project.status,
		PROJECT_STATUS,
		PROJECT_STATUS_LABELS,
	);
	const { color, bg } = getEnumColor(
		project.status,
		PROJECT_STATUS,
		PROJECT_STATUS_COLORS,
	);

	return (
		<TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
			<View style={styles.cardHeader}>
				<Text style={styles.cardTitle} numberOfLines={1}>
					{project.name}
				</Text>
				<View style={[styles.statusBadge, { backgroundColor: bg }]}>
					<Text style={[styles.statusText, { color }]}>{label}</Text>
				</View>
			</View>
			{project.code && <Text style={styles.cardCode}># {project.code}</Text>}
			{project.customerName && (
				<View style={styles.cardRow}>
					<Ionicons
						name='person-outline'
						size={13}
						color={theme.colors.muted}
					/>
					<Text style={styles.cardMeta}>{project.customerName}</Text>
				</View>
			)}
			{project.deadline && (
				<View style={styles.cardRow}>
					<Ionicons
						name='calendar-outline'
						size={13}
						color={theme.colors.muted}
					/>
					<Text style={styles.cardMeta}>
						{new Date(project.deadline).toLocaleDateString('en-US')}
					</Text>
				</View>
			)}
		</TouchableOpacity>
	);
}
