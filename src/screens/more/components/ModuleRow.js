import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import styles from '../styles/moreScreenStyles';

export default function ModuleRow({ module, onPress }) {
	return (
		<TouchableOpacity
			style={styles.moduleRow}
			onPress={() => onPress(module.key)}
			activeOpacity={0.7}
		>
			<View
				style={[styles.iconWrapper, { backgroundColor: module.color + '22' }]}
			>
				<Ionicons name={module.icon} size={22} color={module.color} />
			</View>
			<View style={styles.moduleText}>
				<Text style={styles.moduleLabel}>{module.label}</Text>
				<Text style={styles.moduleDesc}>{module.description}</Text>
			</View>
			<Ionicons name='chevron-forward' size={18} color={theme.colors.muted} />
		</TouchableOpacity>
	);
}
