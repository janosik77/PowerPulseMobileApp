import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../../styles/myTasksStyles';

export default function AddTaskFab({ onPress }) {
	return (
		<TouchableOpacity style={styles.fab} onPress={onPress} activeOpacity={0.85}>
			<Ionicons name='add' size={28} color='#fff' />
		</TouchableOpacity>
	);
}
