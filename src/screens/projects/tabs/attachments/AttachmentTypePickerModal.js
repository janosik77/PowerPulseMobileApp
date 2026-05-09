import React from 'react';
import { Modal, TouchableOpacity, View, Text } from 'react-native';
import theme from '../../../../theme';
import styles from '../../styles/projectDetailStyles';

export default function AttachmentTypePickerModal({
	visible,
	onClose,
	options,
	attachmentType,
	onSelect,
}) {
	return (
		<Modal
			visible={visible}
			transparent
			animationType='fade'
			onRequestClose={onClose}
		>
			<TouchableOpacity
				style={styles.modalOverlay}
				activeOpacity={1}
				onPress={onClose}
			>
				<View style={[styles.modalSheet, { paddingBottom: 24 }]}>
					<Text style={[styles.modalTitle, { marginBottom: 12 }]}>
						Select type
					</Text>
					{options.map((opt) => (
						<TouchableOpacity
							key={opt.value}
							style={styles.typePickerOption}
							onPress={() => onSelect(opt.value)}
						>
							<Text
								style={[
									styles.typePickerOptionText,
									opt.value === attachmentType && {
										color: theme.colors.accent,
										fontWeight: '600',
									},
								]}
							>
								{opt.label}
							</Text>
						</TouchableOpacity>
					))}
				</View>
			</TouchableOpacity>
		</Modal>
	);
}
