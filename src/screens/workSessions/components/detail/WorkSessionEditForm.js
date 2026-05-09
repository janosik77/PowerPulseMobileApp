import React from 'react';
import {
	KeyboardAvoidingView,
	Platform,
	View,
	Text,
	TouchableOpacity,
	TextInput,
	ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/workSessionDetailStyles';

export default function WorkSessionEditForm({
	visible,
	isAdmin,
	editValues,
	setEditField,
	loadingPickerData,
	saving,
	onOpenEmployeePicker,
	onOpenProjectPicker,
	onCancel,
	onSave,
}) {
	if (!visible) return null;

	return (
		<KeyboardAvoidingView
			behavior={Platform.OS === 'ios' ? 'padding' : undefined}
		>
			<View style={styles.editForm}>
				<Text style={styles.editFormTitle}>Edit Session</Text>

				{loadingPickerData && (
					<ActivityIndicator
						size='small'
						color={theme.colors.accent}
						style={{ marginBottom: 12 }}
					/>
				)}

				{isAdmin && (
					<>
						<Text style={styles.fieldLabel}>Employee</Text>
						<TouchableOpacity
							style={styles.selectRow}
							onPress={onOpenEmployeePicker}
							activeOpacity={0.8}
						>
							<Text
								style={
									editValues.employeeName
										? styles.selectValue
										: styles.selectPlaceholder
								}
								numberOfLines={1}
							>
								{editValues.employeeName || 'Select employee...'}
							</Text>
							<Ionicons
								name='chevron-down'
								size={16}
								color={theme.colors.muted}
							/>
						</TouchableOpacity>
					</>
				)}

				<Text style={styles.fieldLabel}>Project</Text>
				<TouchableOpacity
					style={styles.selectRow}
					onPress={onOpenProjectPicker}
					activeOpacity={0.8}
				>
					<Text
						style={
							editValues.projectName
								? styles.selectValue
								: styles.selectPlaceholder
						}
						numberOfLines={1}
					>
						{editValues.projectName || 'Select project...'}
					</Text>
					<Ionicons name='chevron-down' size={16} color={theme.colors.muted} />
				</TouchableOpacity>

				<Text style={styles.fieldLabel}>Start (YYYY-MM-DDTHH:MM)</Text>
				<TextInput
					style={styles.input}
					value={editValues.startedAt}
					onChangeText={(value) => setEditField('startedAt', value)}
					placeholder='e.g. 2025-05-01T08:00'
					placeholderTextColor={theme.colors.muted}
					autoCapitalize='none'
					keyboardType='ascii-capable'
				/>

				<Text style={styles.fieldLabel}>End (YYYY-MM-DDTHH:MM)</Text>
				<TextInput
					style={styles.input}
					value={editValues.endedAt}
					onChangeText={(value) => setEditField('endedAt', value)}
					placeholder='e.g. 2025-05-01T16:30'
					placeholderTextColor={theme.colors.muted}
					autoCapitalize='none'
					keyboardType='ascii-capable'
				/>

				<Text style={styles.fieldLabel}>Note</Text>
				<TextInput
					style={styles.textArea}
					value={editValues.note}
					onChangeText={(value) => setEditField('note', value)}
					multiline
					numberOfLines={3}
					textAlignVertical='top'
					placeholder='Note...'
					placeholderTextColor={theme.colors.muted}
				/>

				<View style={styles.editFormActions}>
					<TouchableOpacity
						style={styles.cancelBtn}
						onPress={onCancel}
						activeOpacity={0.75}
					>
						<Text style={styles.cancelBtnText}>Cancel</Text>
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
							<Text style={styles.saveBtnText}>Save</Text>
						)}
					</TouchableOpacity>
				</View>
			</View>
		</KeyboardAvoidingView>
	);
}
