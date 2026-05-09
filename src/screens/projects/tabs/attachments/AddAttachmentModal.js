import React from 'react';
import {
	Modal,
	KeyboardAvoidingView,
	Platform,
	View,
	Text,
	TouchableOpacity,
	Image,
	TextInput,
	ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/projectDetailStyles';

export default function AddAttachmentModal({
	visible,
	uploading,
	onClose,
	saveError,
	pickedImage,
	onPickImage,
	selectedTypeLabel,
	onOpenTypePicker,
	caption,
	setCaption,
	onSave,
}) {
	return (
		<Modal
			visible={visible}
			transparent
			animationType='slide'
			onRequestClose={() => !uploading && onClose()}
		>
			<KeyboardAvoidingView
				style={styles.modalOverlay}
				behavior={Platform.OS === 'ios' ? 'padding' : undefined}
			>
				<View style={styles.modalSheet}>
					<View style={styles.modalHeader}>
						<Text style={styles.modalTitle}>Add attachment</Text>
						<TouchableOpacity
							onPress={() => !uploading && onClose()}
							disabled={uploading}
						>
							<Ionicons name='close' size={22} color={theme.colors.text} />
						</TouchableOpacity>
					</View>

					{saveError && (
						<Text style={styles.attachModalError}>{saveError}</Text>
					)}

					<TouchableOpacity
						style={styles.attachPickerBtn}
						onPress={onPickImage}
						disabled={uploading}
						activeOpacity={0.8}
					>
						{pickedImage ? (
							<Image
								source={{ uri: pickedImage.uri }}
								style={styles.attachPickerPreview}
								resizeMode='cover'
							/>
						) : (
							<View style={styles.attachPickerPlaceholder}>
								<Ionicons
									name='image-outline'
									size={32}
									color={theme.colors.muted}
								/>
								<Text style={styles.attachPickerPlaceholderText}>
									Tap to select image
								</Text>
							</View>
						)}
					</TouchableOpacity>

					<View style={styles.modalField}>
						<Text style={styles.modalLabel}>Attachment type</Text>
						<TouchableOpacity
							style={styles.modalInput}
							onPress={onOpenTypePicker}
							disabled={uploading}
						>
							<Text style={{ color: theme.colors.text }}>
								{selectedTypeLabel}
							</Text>
						</TouchableOpacity>
					</View>

					<View style={styles.modalField}>
						<Text style={styles.modalLabel}>Description (optional)</Text>
						<TextInput
							style={[styles.modalInput, styles.modalTextArea]}
							value={caption}
							onChangeText={setCaption}
							placeholder='Add a description...'
							placeholderTextColor={theme.colors.muted}
							multiline
							numberOfLines={2}
							editable={!uploading}
						/>
					</View>

					<View style={styles.modalActions}>
						<TouchableOpacity
							style={styles.cancelBtn}
							onPress={() => !uploading && onClose()}
							disabled={uploading}
						>
							<Text style={styles.cancelBtnText}>Cancel</Text>
						</TouchableOpacity>
						<TouchableOpacity
							style={[styles.submitBtn, uploading && styles.submitBtnDisabled]}
							onPress={onSave}
							disabled={uploading}
						>
							{uploading ? (
								<ActivityIndicator size='small' color='#fff' />
							) : (
								<Text style={styles.submitBtnText}>Save</Text>
							)}
						</TouchableOpacity>
					</View>
				</View>
			</KeyboardAvoidingView>
		</Modal>
	);
}
