import React from 'react';
import { View, Text } from 'react-native';
import Card from '../../../../shared/components/Card';
import theme from '../../../../theme';
import {
	PROJECT_STATUS,
	PROJECT_STATUS_LABELS,
	PROJECT_STATUS_COLORS,
} from '../../../../shared/utils/enums';
import styles from '../../styles/customerDetailStyles';

export default function CustomerProjectsSection({ projects }) {
	return (
		<Card style={styles.sectionCard}>
			<Text style={styles.sectionTitle}>Projects ({projects.length})</Text>
			{projects.length === 0 ? (
				<Text style={styles.emptyText}>
					No projects assigned to this customer.
				</Text>
			) : (
				projects.map((project) => {
					const key = PROJECT_STATUS[project.status] ?? 'DRAFT';
					const pLabel = PROJECT_STATUS_LABELS[key] ?? key;
					const { color, bg } = PROJECT_STATUS_COLORS[key] ?? {
						color: theme.colors.muted,
						bg: theme.colors.border,
					};
					return (
						<View key={project.id} style={styles.projectRow}>
							<View style={styles.projectLeft}>
								<Text style={styles.projectId}>#{project.id}</Text>
								<Text style={styles.projectName} numberOfLines={1}>
									{project.name}
								</Text>
							</View>
							<View
								style={[
									styles.pill,
									{ backgroundColor: bg, borderColor: color },
								]}
							>
								<Text style={[styles.pillText, { color }]}>{pLabel}</Text>
							</View>
						</View>
					);
				})
			)}
		</Card>
	);
}
