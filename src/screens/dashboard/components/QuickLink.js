import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/dashboardStyles';

export default function QuickLink({ icon, label, color, onPress }) {
	return (
		<TouchableOpacity
			style={styles.quickLinkItem}
			onPress={onPress}
			activeOpacity={0.7}
		>
			<View style={[styles.quickLinkIcon, { backgroundColor: color + '22' }]}>
				<Ionicons name={icon} size={22} color={color} />
			</View>
			<Text style={styles.quickLinkLabel}>{label}</Text>
		</TouchableOpacity>
	);
}
