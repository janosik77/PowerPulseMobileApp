import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../../styles/workSessionDetailStyles';

export default function WorkSessionAdminBar({
	visible,
	deleting,
	onEdit,
	onDelete,
}) {
	if (!visible) return null;

	return (
		<View style={styles.adminBar}>
			<TouchableOpacity
				style={styles.adminActionBtn}
				onPress={onEdit}
				activeOpacity={0.8}
			>
				<Ionicons name='pencil-outline' size={16} color='#fff' />
				<Text style={styles.adminActionText}>Edit</Text>
			</TouchableOpacity>
			<TouchableOpacity
				style={styles.adminActionBtnDanger}
				onPress={onDelete}
				disabled={deleting}
				activeOpacity={0.8}
			>
				{deleting ? (
					<ActivityIndicator size='small' color='#fff' />
				) : (
					<>
						<Ionicons name='trash-outline' size={16} color='#fff' />
						<Text style={styles.adminActionText}>Delete</Text>
					</>
				)}
			</TouchableOpacity>
		</View>
	);
}
