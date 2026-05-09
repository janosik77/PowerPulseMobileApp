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
	ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/vehicleDetailStyles';

export default function AssignVehicleSheet({
	visible,
	onClose,
	assignEmployees,
	assignEmployeeId,
	setAssignEmployeeId,
	assignNote,
	setAssignNote,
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
						<Text style={styles.sheetTitle}>Assign Vehicle</Text>
						<TouchableOpacity onPress={onClose}>
							<Ionicons name='close' size={22} color={theme.colors.muted} />
						</TouchableOpacity>
					</View>
					<Text style={styles.sheetLabel}>Employee *</Text>
					{assignEmployees.length === 0 ? (
						<Text style={styles.assignEmptyText}>Loading employees...</Text>
					) : (
						<ScrollView
							style={styles.assignEmployeeListScroll}
							showsVerticalScrollIndicator
						>
							{assignEmployees.map((employee) => (
								<TouchableOpacity
									key={employee.id}
									style={[
										styles.empOption,
										assignEmployeeId === employee.id && styles.empOptionActive,
									]}
									onPress={() => setAssignEmployeeId(employee.id)}
									activeOpacity={0.8}
								>
									<Text
										style={[
											styles.empOptionText,
											assignEmployeeId === employee.id &&
												styles.empOptionTextActive,
										]}
									>
										{employee.name}
									</Text>
									{assignEmployeeId === employee.id && (
										<Ionicons
											name='checkmark'
											size={16}
											color={theme.colors.accent}
										/>
									)}
								</TouchableOpacity>
							))}
						</ScrollView>
					)}
					<Text style={styles.sheetLabel}>Note (optional)</Text>
					<TextInput
						style={[styles.sheetTextArea, { minHeight: 60 }]}
						placeholder='Reason for assignment...'
						placeholderTextColor={theme.colors.muted}
						value={assignNote}
						onChangeText={setAssignNote}
						multiline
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
								<Text style={styles.sheetSubmitText}>Assign</Text>
							)}
						</TouchableOpacity>
					</View>
				</View>
			</KeyboardAvoidingView>
		</Modal>
	);
}
