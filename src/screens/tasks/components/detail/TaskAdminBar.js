import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../../styles/taskDetailStyles';

export default function TaskAdminBar({ task, navigation, onDelete }) {
	return (
		<View style={styles.adminBar}>
			<TouchableOpacity
				style={styles.adminActionBtn}
				onPress={() =>
					navigation.navigate('TaskForm', {
						mode: 'edit',
						task,
						projectId: task.projectId,
					})
				}
				activeOpacity={0.8}
			>
				<Ionicons name='create-outline' size={16} color='#fff' />
				<Text style={styles.adminActionText}>Edit</Text>
			</TouchableOpacity>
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
