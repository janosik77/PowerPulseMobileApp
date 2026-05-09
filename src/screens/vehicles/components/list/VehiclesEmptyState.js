import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/vehiclesScreenStyles';

export default function VehiclesEmptyState({ loading }) {
	return (
		<View style={styles.center}>
			{loading ? (
				<Text style={styles.loadingText}>Loading...</Text>
			) : (
				<>
					<Ionicons name='car-outline' size={48} color={theme.colors.muted} />
					<Text style={styles.emptyText}>No vehicles</Text>
				</>
			)}
		</View>
	);
}
