import React from 'react';
import { View, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import styles from '../../styles/taskFormStyles';

export default function TaskFormActions({
	isEdit,
	submitting,
	onCancel,
	onSubmit,
}) {
	return (
		<View style={styles.actions}>
			<TouchableOpacity
				style={styles.cancelBtn}
				onPress={onCancel}
				disabled={submitting}
			>
				<Text style={styles.cancelText}>Cancel</Text>
			</TouchableOpacity>
			<TouchableOpacity
				style={[styles.submitBtn, submitting && { opacity: 0.6 }]}
				onPress={onSubmit}
				disabled={submitting}
			>
				{submitting ? (
					<ActivityIndicator size='small' color='#fff' />
				) : (
					<Text style={styles.submitText}>
						{isEdit ? 'Save' : 'Create Task'}
					</Text>
				)}
			</TouchableOpacity>
		</View>
	);
}
