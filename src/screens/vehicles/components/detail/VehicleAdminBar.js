import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../../styles/vehicleDetailStyles';

export default function VehicleAdminBar({
	isAdmin,
	hasActiveAssignment,
	onEdit,
	onAssign,
	onDelete,
}) {
	if (!isAdmin) return null;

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
			{!hasActiveAssignment && (
				<TouchableOpacity
					style={styles.adminActionBtnSuccess}
					onPress={onAssign}
					activeOpacity={0.8}
				>
					<Ionicons name='person-add-outline' size={16} color='#fff' />
					<Text style={styles.adminActionText}>Przypisz</Text>
				</TouchableOpacity>
			)}
			<TouchableOpacity
				style={styles.adminActionBtnDanger}
				onPress={onDelete}
				activeOpacity={0.8}
			>
				<Ionicons name='trash-outline' size={16} color='#fff' />
				<Text style={styles.adminActionText}>Delete</Text>
			</TouchableOpacity>
		</View>
	);
}
