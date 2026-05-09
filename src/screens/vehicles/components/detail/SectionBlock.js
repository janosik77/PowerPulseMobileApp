import React from 'react';
import { View, Text } from 'react-native';
import styles from '../../styles/vehicleDetailStyles';

export default function SectionBlock({ title, children }) {
	return (
		<View style={styles.section}>
			<Text style={styles.sectionTitle}>{title}</Text>
			<View style={styles.card}>{children}</View>
		</View>
	);
}
