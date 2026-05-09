import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/projectFormStyles';
import SectionTitle from './SectionTitle';

export default function ProjectPhotoPicker({
	avatarPreview,
	onPick,
	onRemove,
}) {
	return (
		<>
			<SectionTitle title='Project Photo' />
			<TouchableOpacity
				style={styles.photoPickerBtn}
				onPress={onPick}
				activeOpacity={0.8}
			>
				{avatarPreview ? (
					<Image source={{ uri: avatarPreview }} style={styles.photoPreview} />
				) : (
					<View style={styles.photoPlaceholder}>
						<Ionicons
							name='camera-outline'
							size={32}
							style={styles.photoPlaceholderIcon}
						/>
						<Text style={styles.photoPlaceholderText}>Add photo</Text>
					</View>
				)}
			</TouchableOpacity>
			{avatarPreview ? (
				<TouchableOpacity style={styles.photoRemoveBtn} onPress={onRemove}>
					<Text style={styles.photoRemoveText}>Remove photo</Text>
				</TouchableOpacity>
			) : null}
		</>
	);
}
