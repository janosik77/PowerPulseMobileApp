import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/settingsScreenStyles';

export default function SettingsSection({ title, children }) {
	return (
		<View style={styles.section}>
			<Text style={styles.sectionTitle}>{title}</Text>
			<View style={styles.infoCard}>{children}</View>
		</View>
	);
}
