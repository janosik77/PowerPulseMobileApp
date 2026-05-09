import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { resolveMediaUrl } from '../../../../services/api';
import {
	VEHICLE_STATUS,
	VEHICLE_STATUS_LABELS,
	VEHICLE_STATUS_COLORS,
	getEnumLabel,
	getEnumColor,
} from '../../../../shared/utils/enums';
import { getVehicleName } from '../../utils/vehiclesListHelpers';
import theme from '../../../../theme';
import styles from '../../styles/vehiclesScreenStyles';

function withImageVersion(url, version) {
	if (!url) return '';
	if (!version) return url;
	const separator = url.includes('?') ? '&' : '?';
	return `${url}${separator}v=${version}`;
}

export default function VehicleCard({ vehicle, imageVersion, onPress }) {
	const [imgError, setImgError] = useState(false);
	const label = getEnumLabel(
		vehicle.status,
		VEHICLE_STATUS,
		VEHICLE_STATUS_LABELS,
	);
	const { color, bg } = getEnumColor(
		vehicle.status,
		VEHICLE_STATUS,
		VEHICLE_STATUS_COLORS,
	);
	const photoUrl = withImageVersion(resolveMediaUrl(vehicle.url), imageVersion);

	return (
		<TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
			<View style={styles.photoBanner}>
				{photoUrl && !imgError ? (
					<Image
						source={{ uri: photoUrl }}
						style={styles.vehiclePhoto}
						resizeMode='cover'
						onError={() => setImgError(true)}
					/>
				) : (
					<Ionicons name='car' size={40} color={theme.colors.accent} />
				)}
			</View>
			<View style={styles.infoRow}>
				<View style={styles.info}>
					<Text style={styles.vehicleName} numberOfLines={1}>
						{getVehicleName(vehicle)}
					</Text>
					{vehicle.plateNumber && (
						<Text style={styles.plate}>{vehicle.plateNumber}</Text>
					)}
				</View>
				<View style={[styles.statusBadge, { backgroundColor: bg }]}>
					<Text style={[styles.statusText, { color }]}>{label}</Text>
				</View>
			</View>
		</TouchableOpacity>
	);
}
