import React from 'react';
import { View, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import styles from '../../styles/employeeFormStyles';

export default function EmployeeFormActions({
	isEdit,
	saving,
	onCancel,
	onSave,
}) {
	return (
		<View style={styles.actions}>
			<TouchableOpacity
				style={styles.cancelBtn}
				onPress={onCancel}
				activeOpacity={0.8}
			>
				<Text style={styles.cancelText}>Cancel</Text>
			</TouchableOpacity>
			<TouchableOpacity
				style={styles.saveBtn}
				onPress={onSave}
				disabled={saving}
				activeOpacity={0.8}
			>
				{saving ? (
					<ActivityIndicator size='small' color='#fff' />
				) : (
					<Text style={styles.saveText}>{isEdit ? 'Save' : 'Add'}</Text>
				)}
			</TouchableOpacity>
		</View>
	);
}
