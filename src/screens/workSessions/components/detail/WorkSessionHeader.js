import React from 'react';
import { View, Text } from 'react-native';
import styles from '../../styles/workSessionDetailStyles';

export default function WorkSessionHeader({ status, duration }) {
	return (
		<View style={styles.sessionHeader}>
			<View
				style={[styles.statusBadge, { backgroundColor: status.color + '22' }]}
			>
				<View style={[styles.statusDot, { backgroundColor: status.color }]} />
				<Text style={[styles.statusText, { color: status.color }]}>
					{status.label}
				</Text>
			</View>
			<Text style={styles.duration}>{duration}</Text>
			<Text style={styles.durationLabel}>Duration</Text>
		</View>
	);
}
