import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import styles from '../styles/projectDetailStyles';

export default function EmptyTabState({ icon, text }) {
	return (
		<View style={styles.tabCenter}>
			<Ionicons name={icon} size={40} color={theme.colors.muted} />
			<Text style={styles.tabEmptyText}>{text}</Text>
		</View>
	);
}
