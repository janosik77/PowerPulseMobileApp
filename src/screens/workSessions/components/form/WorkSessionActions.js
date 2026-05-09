import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import styles from '../../styles/workSessionFormStyles';

export default function WorkSessionActions({ saving, onCancel, onSave }) {
	return (
		<View style={styles.actions}>
			<TouchableOpacity
				style={styles.cancelBtn}
				onPress={onCancel}
				activeOpacity={0.8}
			>
				<Text style={styles.cancelBtnText}>Cancel</Text>
			</TouchableOpacity>
			<TouchableOpacity
				style={[styles.saveBtn, saving && { opacity: 0.6 }]}
				onPress={onSave}
				disabled={saving}
				activeOpacity={0.8}
			>
				{saving ? (
					<ActivityIndicator size='small' color='#fff' />
				) : (
					<Text style={styles.saveBtnText}>Save</Text>
				)}
			</TouchableOpacity>
		</View>
	);
}
