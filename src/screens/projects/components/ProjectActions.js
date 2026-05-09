import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import styles from '../styles/projectFormStyles';

export default function ProjectActions({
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
				style={[styles.submitBtn, submitting && styles.disabled]}
				onPress={onSubmit}
				disabled={submitting}
			>
				{submitting ? (
					<ActivityIndicator size='small' color='#fff' />
				) : (
					<Text style={styles.submitText}>
						{isEdit ? 'Save' : 'Create Project'}
					</Text>
				)}
			</TouchableOpacity>
		</View>
	);
}
