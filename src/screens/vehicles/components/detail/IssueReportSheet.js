import React from 'react';
import {
	Modal,
	KeyboardAvoidingView,
	TouchableOpacity,
	View,
	Text,
	TextInput,
	ActivityIndicator,
	Platform,
	StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/vehicleDetailStyles';

export default function IssueReportSheet({
	visible,
	onClose,
	issueDesc,
	setIssueDesc,
	onSubmit,
	submitting,
}) {
	return (
		<Modal
			visible={visible}
			transparent
			animationType='slide'
			onRequestClose={onClose}
		>
			<KeyboardAvoidingView
				behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
				style={styles.sheetOverlay}
			>
				<TouchableOpacity
					style={StyleSheet.absoluteFill}
					onPress={onClose}
					activeOpacity={1}
				/>
				<View style={styles.sheet}>
					<View style={styles.sheetHeader}>
						<Text style={styles.sheetTitle}>Report issue</Text>
						<TouchableOpacity onPress={onClose}>
							<Ionicons name='close' size={22} color={theme.colors.muted} />
						</TouchableOpacity>
					</View>
					<Text style={styles.sheetLabel}>Issue description *</Text>
					<TextInput
						style={styles.sheetTextArea}
						placeholder='Describe the issue…'
						placeholderTextColor={theme.colors.muted}
						value={issueDesc}
						onChangeText={setIssueDesc}
						multiline
						numberOfLines={4}
						textAlignVertical='top'
					/>
					<View style={styles.sheetActions}>
						<TouchableOpacity style={styles.sheetCancelBtn} onPress={onClose}>
							<Text style={styles.sheetCancelText}>Cancel</Text>
						</TouchableOpacity>
						<TouchableOpacity
							style={[styles.sheetSubmitBtn, submitting && { opacity: 0.6 }]}
							onPress={onSubmit}
							disabled={submitting}
						>
							{submitting ? (
								<ActivityIndicator size='small' color='#fff' />
							) : (
								<Text style={styles.sheetSubmitText}>Submit issue</Text>
							)}
						</TouchableOpacity>
					</View>
				</View>
			</KeyboardAvoidingView>
		</Modal>
	);
}
