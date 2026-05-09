import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { resolveMediaUrl } from '../../../services/api';
import theme from '../../../theme';
import styles from '../styles/dashboardStyles';

function withImageVersion(url, version) {
	if (!url) return '';
	if (!version) return url;
	const separator = url.includes('?') ? '&' : '?';
	return `${url}${separator}v=${version}`;
}

export default function AssignedVehicleCard({
	vehicle,
	imageVersion,
	onPress,
}) {
	const [imgError, setImgError] = useState(false);

	if (!vehicle) return null;

	const photoUrl = withImageVersion(resolveMediaUrl(vehicle.url), imageVersion);
	const vehicleName = `${vehicle.make} ${vehicle.model}`;

	return (
		<TouchableOpacity
			style={styles.assignedVehicleCard}
			onPress={onPress}
			activeOpacity={0.7}
		>
			<View style={styles.vehicleCardPhoto}>
				{photoUrl && !imgError ? (
					<Image
						source={{ uri: photoUrl }}
						style={styles.vehicleCardImage}
						resizeMode='cover'
						onError={() => setImgError(true)}
					/>
				) : (
					<View style={styles.vehicleCardImagePlaceholder}>
						<Ionicons name='car' size={36} color={theme.colors.accent} />
					</View>
				)}
			</View>

			<View style={styles.vehicleCardContent}>
				<Text style={styles.vehicleCardLabel}>Your Vehicle</Text>
				<Text style={styles.vehicleCardName} numberOfLines={1}>
					{vehicleName}
				</Text>
				{vehicle.plateNumber && (
					<Text style={styles.vehicleCardPlate}>{vehicle.plateNumber}</Text>
				)}
				{vehicle.year && (
					<Text style={styles.vehicleCardYear}>{vehicle.year}</Text>
				)}
			</View>

			<Ionicons
				name='chevron-forward'
				size={20}
				color={theme.colors.muted}
				style={styles.vehicleCardArrow}
			/>
		</TouchableOpacity>
	);
}
