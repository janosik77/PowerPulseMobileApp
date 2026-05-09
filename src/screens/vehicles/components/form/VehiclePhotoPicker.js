import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import SectionTitle from './SectionTitle';
import styles from '../../styles/vehicleFormStyles';

export default function VehiclePhotoPicker({
	photoPreview,
	onPickPhoto,
	onRemovePhoto,
}) {
	return (
		<>
			<SectionTitle title='Vehicle Photo' />
			<TouchableOpacity
				style={styles.photoPickerBtn}
				onPress={onPickPhoto}
				activeOpacity={0.8}
			>
				{photoPreview ? (
					<Image source={{ uri: photoPreview }} style={styles.photoPreview} />
				) : (
					<View style={styles.photoPlaceholder}>
						<Ionicons
							name='camera-outline'
							size={32}
							color={theme.colors.muted}
						/>
						<Text style={styles.photoPlaceholderText}>Add photo</Text>
					</View>
				)}
			</TouchableOpacity>
			{photoPreview && (
				<TouchableOpacity style={styles.photoRemoveBtn} onPress={onRemovePhoto}>
					<Text style={styles.photoRemoveText}>Remove photo</Text>
				</TouchableOpacity>
			)}
		</>
	);
}
