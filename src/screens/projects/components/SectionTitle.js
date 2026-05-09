import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/projectFormStyles';

export default function SectionTitle({ title }) {
	return (
		<View style={styles.sectionTitle}>
			<Text style={styles.sectionTitleText}>{title}</Text>
		</View>
	);
}
