import React from 'react';
import { View, Text } from 'react-native';
import styles from '../../styles/vehicleDetailStyles';

export default function EmptyCard({ text }) {
	return (
		<View style={styles.emptyCard}>
			<Text style={styles.emptyCardText}>{text}</Text>
		</View>
	);
}
