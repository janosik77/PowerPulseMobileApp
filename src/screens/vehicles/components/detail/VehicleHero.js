import React from 'react';
import { View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import { resolveMediaUrl } from '../../../../services/api';
import {
	getVehicleStatusMeta,
	getVehicleTitle,
} from '../../utils/vehicleDetailsHelpers';
import styles from '../../styles/vehicleDetailStyles';

export default function VehicleHero({ vehicle }) {
	const photoUrl = resolveMediaUrl(vehicle?.url);
	const { label, color, bg } = getVehicleStatusMeta(vehicle);

	return (
		<View style={styles.hero}>
			<View style={styles.photoWrap}>
				{photoUrl ? (
					<Image source={{ uri: photoUrl }} style={styles.photo} />
				) : (
					<Ionicons name='car' size={44} color={theme.colors.accent} />
				)}
			</View>
			<Text style={styles.heroTitle}>{getVehicleTitle(vehicle)}</Text>
			{vehicle?.year != null && (
				<Text style={styles.heroYear}>{vehicle.year}</Text>
			)}
			<View style={[styles.statusBadge, { backgroundColor: bg }]}>
				<Text style={[styles.statusText, { color }]}>{label}</Text>
			</View>
		</View>
	);
}
