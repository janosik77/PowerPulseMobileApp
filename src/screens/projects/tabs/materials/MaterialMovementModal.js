import React from 'react';
import {
	View,
	Text,
	Modal,
	TouchableOpacity,
	TextInput,
	KeyboardAvoidingView,
	Platform,
	ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/projectDetailStyles';

export default function MaterialMovementModal({
	movementModal,
	saving,
	movQty,
	setMovQty,
	movNote,
	setMovNote,
	onClose,
	onSubmit,
}) {
	return (
		<Modal
			visible={!!movementModal}
			transparent
			animationType='slide'
			onRequestClose={() => !saving && onClose()}
		>
			<KeyboardAvoidingView
				style={styles.modalOverlay}
				behavior={Platform.OS === 'ios' ? 'padding' : undefined}
			>
				<View style={styles.modalSheet}>
					<View style={styles.modalHeader}>
						<Text style={styles.modalTitle}>
							{movementModal?.mode === 'consume'
								? 'Consume material'
								: movementModal?.mode === 'return_storage'
									? 'Return to storage'
									: 'Return material'}
						</Text>
						<TouchableOpacity
							onPress={() => !saving && onClose()}
							style={styles.modalClose}
						>
							<Ionicons name='close' size={22} color={theme.colors.text} />
						</TouchableOpacity>
					</View>

					{movementModal && (
						<>
							<View style={styles.modalMaterialName}>
								<Ionicons
									name='cube-outline'
									size={16}
									color={theme.colors.accent}
								/>
								<Text style={styles.modalMaterialText} numberOfLines={1}>
									{movementModal.item.materialName ??
										movementModal.item.name ??
										'Material'}
								</Text>
								{movementModal.mode === 'consume' &&
									(movementModal.item.quantity ??
										movementModal.item.availableQuantity) != null && (
										<Text style={styles.modalAvailable}>
											Available:{' '}
											{movementModal.item.quantity ??
												movementModal.item.availableQuantity}{' '}
											{movementModal.item.unit ?? ''}
										</Text>
									)}
							</View>

							<View style={styles.modalField}>
								<Text style={styles.modalLabel}>
									Quantity{' '}
									{movementModal.item.unit
										? `(${movementModal.item.unit})`
										: ''}
								</Text>
								<TextInput
									style={styles.modalInput}
									value={movQty}
									onChangeText={setMovQty}
									keyboardType='decimal-pad'
									placeholder='0'
									placeholderTextColor={theme.colors.muted}
									editable={!saving}
								/>
							</View>

							<View style={styles.modalField}>
								<Text style={styles.modalLabel}>Note (optional)</Text>
								<TextInput
									style={[styles.modalInput, styles.modalTextArea]}
									value={movNote}
									onChangeText={setMovNote}
									placeholder='Add a note...'
									placeholderTextColor={theme.colors.muted}
									multiline
									numberOfLines={3}
									editable={!saving}
								/>
							</View>

							<View style={styles.modalActions}>
								<TouchableOpacity
									style={styles.cancelBtn}
									onPress={() => !saving && onClose()}
									disabled={saving}
								>
									<Text style={styles.cancelBtnText}>Cancel</Text>
								</TouchableOpacity>
								<TouchableOpacity
									style={[
										styles.submitBtn,
										movementModal.mode === 'restore' && styles.submitBtnRestore,
										saving && styles.submitBtnDisabled,
									]}
									onPress={onSubmit}
									disabled={saving}
								>
									{saving ? (
										<ActivityIndicator size='small' color='#fff' />
									) : (
										<Text style={styles.submitBtnText}>
											{movementModal.mode === 'consume' ? 'Consume' : 'Return'}
										</Text>
									)}
								</TouchableOpacity>
							</View>
						</>
					)}
				</View>
			</KeyboardAvoidingView>
		</Modal>
	);
}
