import React from 'react';
import { TouchableOpacity, View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/employeeFormStyles';
import SectionTitle from './SectionTitle';

export default function EmployeeAvatarPicker({
	avatarPreview,
	onPickAvatar,
	onRemoveAvatar,
}) {
	return (
		<>
			<SectionTitle title='Profile Photo' />
			<TouchableOpacity
				style={styles.avatarPickerBtn}
				onPress={onPickAvatar}
				activeOpacity={0.8}
			>
				{avatarPreview ? (
					<Image source={{ uri: avatarPreview }} style={styles.avatarPreview} />
				) : (
					<View style={styles.avatarPlaceholder}>
						<Ionicons
							name='person-circle-outline'
							size={40}
							color={theme.colors.muted}
						/>
						<Text style={styles.avatarPlaceholderText}>Add photo</Text>
					</View>
				)}
			</TouchableOpacity>
			{avatarPreview && (
				<TouchableOpacity
					style={styles.avatarRemoveBtn}
					onPress={onRemoveAvatar}
				>
					<Text style={styles.avatarRemoveText}>Remove photo</Text>
				</TouchableOpacity>
			)}
		</>
	);
}
