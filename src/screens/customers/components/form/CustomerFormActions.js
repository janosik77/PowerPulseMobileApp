import React from 'react';
import { View } from 'react-native';
import Button from '../../../../shared/components/Button';
import theme from '../../../../theme';
import styles from '../../styles/customerFormStyles';

export default function CustomerFormActions({
	isEdit,
	submitting,
	onCancel,
	onSubmit,
}) {
	return (
		<View style={styles.actions}>
			<Button
				title='Cancel'
				color={theme.colors.muted}
				onPress={onCancel}
				disabled={submitting}
				style={styles.actionBtn}
			/>
			<Button
				title={isEdit ? 'Save' : 'Create'}
				color={theme.colors.accent}
				onPress={onSubmit}
				disabled={submitting}
				loading={submitting}
				style={styles.actionBtn}
			/>
		</View>
	);
}
