import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/vehicleDetailStyles';

export default function MetaItem({ icon, text, label }) {
	return (
		<View style={styles.metaItem}>
			<Ionicons name={icon} size={13} color={theme.colors.muted} />
			<Text style={styles.metaLabel}>{label}: </Text>
			<Text style={styles.metaValue}>{text}</Text>
		</View>
	);
}
