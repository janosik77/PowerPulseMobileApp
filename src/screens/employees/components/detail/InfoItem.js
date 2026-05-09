import React from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import styles from '../../styles/employeeDetailStyles';

export default function InfoItem({ label, value, link }) {
	return (
		<View style={styles.infoItem}>
			<Text style={styles.infoLabel}>{label}</Text>
			{link ? (
				<TouchableOpacity onPress={() => Linking.openURL(link)}>
					<Text style={[styles.infoValue, styles.infoLink]}>
						{value || '—'}
					</Text>
				</TouchableOpacity>
			) : (
				<Text style={styles.infoValue}>{value || '—'}</Text>
			)}
		</View>
	);
}
