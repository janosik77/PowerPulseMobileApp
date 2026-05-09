import React from 'react';
import {
	Modal,
	View,
	Text,
	TouchableOpacity,
	KeyboardAvoidingView,
	Platform,
	TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/projectDetailStyles';

export default function NoteEditModal({
	visible,
	onClose,
	editContent,
	setEditContent,
	saving,
	onSave,
	title = 'Edit Note',
	placeholder = 'Note content...',
	saveLabel = 'Save',
	showTypeSelector = false,
	selectedTypeLabel = '',
	onOpenTypePicker,
}) {
	return (
		<Modal
			visible={visible}
			animationType='slide'
			transparent
			onRequestClose={onClose}
		>
			<KeyboardAvoidingView
				style={styles.modalOverlay}
				behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
			>
				<View style={styles.modalSheet}>
					<View style={styles.modalHeader}>
						<Text style={styles.modalTitle}>{title}</Text>
						<TouchableOpacity onPress={onClose}>
							<Ionicons name='close' size={22} color={theme.colors.muted} />
						</TouchableOpacity>
					</View>
					{showTypeSelector && (
						<View style={styles.modalField}>
							<Text style={styles.modalLabel}>Note type</Text>
							<TouchableOpacity
								style={styles.modalInput}
								onPress={onOpenTypePicker}
								disabled={saving}
							>
								<Text style={{ color: theme.colors.text }}>
									{selectedTypeLabel}
								</Text>
							</TouchableOpacity>
						</View>
					)}
					<TextInput
						style={styles.noteEditInput}
						value={editContent}
						onChangeText={setEditContent}
						multiline
						numberOfLines={6}
						placeholderTextColor={theme.colors.muted}
						placeholder={placeholder}
						autoFocus
					/>
					<View style={styles.modalActions}>
						<TouchableOpacity
							style={[styles.modalBtn, styles.modalBtnCancel]}
							onPress={onClose}
						>
							<Text style={styles.modalBtnCancelText}>Cancel</Text>
						</TouchableOpacity>
						<TouchableOpacity
							style={[styles.modalBtn, styles.modalBtnSave]}
							onPress={onSave}
							disabled={saving}
						>
							<Text style={styles.modalBtnSaveText}>
								{saving ? 'Saving…' : saveLabel}
							</Text>
						</TouchableOpacity>
					</View>
				</View>
			</KeyboardAvoidingView>
		</Modal>
	);
}
