import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/workSessionDetailStyles';

export default function WorkSessionNoteSection({ session, editOpen }) {
	if (!(session?.note && !editOpen)) return null;

	return (
		<View style={styles.noteSection}>
			<View style={styles.noteSectionHeader}>
				<Ionicons
					name='document-text-outline'
					size={16}
					color={theme.colors.accent}
				/>
				<Text style={styles.noteSectionTitle}>Note</Text>
			</View>
			<Text style={styles.noteText}>{session.note}</Text>
		</View>
	);
}
