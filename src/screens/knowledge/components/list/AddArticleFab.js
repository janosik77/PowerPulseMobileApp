import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../../styles/knowledgeBaseStyles';

export default function AddArticleFab({ onPress }) {
	return (
		<TouchableOpacity style={styles.fab} onPress={onPress} activeOpacity={0.8}>
			<Ionicons name='add' size={26} color='#fff' />
		</TouchableOpacity>
	);
}
