import React from 'react';
import { View, Text } from 'react-native';
import theme from '../../../theme';
import styles from '../styles/dashboardStyles';
import QuickLink from './QuickLink';

export default function QuickAccessSection({
	onProjectsPress,
	onWorkSessionsPress,
	onKnowledgeBasePress,
}) {
	return (
		<View style={styles.section}>
			<Text style={styles.sectionTitle}>Quick Access</Text>
			<View style={styles.quickLinks}>
				<QuickLink
					icon='briefcase-outline'
					label='Projects'
					color={theme.colors.info}
					onPress={onProjectsPress}
				/>
				<QuickLink
					icon='time-outline'
					label='Work Sessions'
					color={theme.colors.accent}
					onPress={onWorkSessionsPress}
				/>
				<QuickLink
					icon='book-outline'
					label='Knowledge Base'
					color='#a78bfa'
					onPress={onKnowledgeBasePress}
				/>
			</View>
		</View>
	);
}
