import React from 'react';
import { TouchableOpacity, View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/customerFormStyles';

export default function CustomerImagePicker({
	preview,
	placeholderText,
	onPick,
	onRemove,
}) {
	return (
		<>
			<TouchableOpacity
				style={styles.avatarPickerBtn}
				onPress={onPick}
				activeOpacity={0.8}
			>
				{preview ? (
					<Image source={{ uri: preview }} style={styles.avatarPreview} />
				) : (
					<View style={styles.avatarPlaceholder}>
						<Ionicons
							name='person-circle-outline'
							size={40}
							color={theme.colors.muted}
						/>
						<Text style={styles.avatarPlaceholderText}>
							{placeholderText ?? 'Add photo'}
						</Text>
					</View>
				)}
			</TouchableOpacity>

			{preview && onRemove ? (
				<TouchableOpacity style={styles.avatarRemoveBtn} onPress={onRemove}>
					<Text style={styles.avatarRemoveText}>Remove photo</Text>
				</TouchableOpacity>
			) : (
				<View style={styles.avatarSpacer} />
			)}
		</>
	);
}
