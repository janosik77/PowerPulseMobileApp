import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import theme from '../../../../theme';
import { uploadFileAPI } from '../../../../services/api';
import {
	createProjectAttachmentAPI,
	deleteProjectAttachmentAPI,
} from '../../../../services/projectService';
import {
	ATTACHMENT_TYPE,
	ATTACHMENT_TYPE_LABELS,
} from '../../../../shared/utils/enums';
import { isAdmin } from '../../utils/projectDetailsHelpers';
import styles from '../../styles/projectDetailStyles';
import EmptyTabState from '../../components/EmptyTabState';
import AttachmentCard from './AttachmentCard';
import AddAttachmentModal from './AddAttachmentModal';
import AttachmentTypePickerModal from './AttachmentTypePickerModal';

const ATTACHMENT_TYPE_OPTIONS = Object.entries(ATTACHMENT_TYPE).map(
	([numStr, key]) => ({
		value: parseInt(numStr, 10),
		label: ATTACHMENT_TYPE_LABELS[key] ?? key,
	}),
);

export default function ProjectAttachmentsTab({
	attachments: initialAttachments,
	projectId,
	user,
}) {
	const [list, setList] = useState(initialAttachments ?? []);
	const [modalVisible, setModalVisible] = useState(false);
	const [pickedImage, setPickedImage] = useState(null);
	const [caption, setCaption] = useState('');
	const [attachmentType, setAttachmentType] = useState(0);
	const [typePickerVisible, setTypePickerVisible] = useState(false);
	const [uploading, setUploading] = useState(false);
	const [saveError, setSaveError] = useState(null);

	const openModal = () => {
		setPickedImage(null);
		setCaption('');
		setAttachmentType(0);
		setSaveError(null);
		setModalVisible(true);
	};

	const pickImage = async () => {
		const result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ['images'],
			quality: 0.8,
			allowsEditing: false,
		});
		if (!result.canceled && result.assets?.length > 0) {
			setPickedImage(result.assets[0]);
		}
	};

	const handleSave = async () => {
		if (!pickedImage) {
			setSaveError('Please select an image first.');
			return;
		}
		setUploading(true);
		setSaveError(null);
		try {
			const uploadResult = await uploadFileAPI(pickedImage, 'project');
			const url =
				uploadResult?.url ?? uploadResult?.Url ?? uploadResult?.path ?? '';
			if (!url) throw new Error('Upload succeeded but no URL was returned.');
			const created = await createProjectAttachmentAPI({
				projectId: Number(projectId),
				url,
				caption: caption.trim() || null,
				attachmentType,
			});
			setList((prev) => [
				...prev,
				created ?? {
					id: Date.now(),
					url,
					caption: caption.trim(),
					attachmentType,
				},
			]);
			setModalVisible(false);
		} catch (e) {
			setSaveError(e.message || 'Failed to save attachment.');
		} finally {
			setUploading(false);
		}
	};

	const handleDelete = (attId) => {
		Alert.alert('Delete Attachment', 'Are you sure?', [
			{ text: 'Cancel', style: 'cancel' },
			{
				text: 'Delete',
				style: 'destructive',
				onPress: async () => {
					try {
						await deleteProjectAttachmentAPI(attId);
						setList((prev) => prev.filter((a) => a.id !== attId));
					} catch (e) {
						Alert.alert('Error', e.message);
					}
				},
			},
		]);
	};

	const selectedTypeLabel =
		ATTACHMENT_TYPE_OPTIONS.find((o) => o.value === attachmentType)?.label ??
		'Select type';

	return (
		<View>
			<View style={styles.taskSectionHeader}>
				<Text style={styles.taskSectionTitle}>
					Attachments{list.length > 0 ? ` (${list.length})` : ''}
				</Text>
				<TouchableOpacity
					style={styles.taskAddBtn}
					onPress={openModal}
					activeOpacity={0.75}
				>
					<Ionicons name='add' size={16} color={theme.colors.accent} />
					<Text style={styles.taskAddBtnText}>Add</Text>
				</TouchableOpacity>
			</View>

			{list.length === 0 ? (
				<EmptyTabState
					icon='attach-outline'
					text='No attachments for this project.'
				/>
			) : (
				<View style={styles.taskList}>
					{list.map((att) => (
						<AttachmentCard
							key={att.id}
							att={att}
							canDelete={isAdmin(user)}
							onDelete={() => handleDelete(att.id)}
						/>
					))}
				</View>
			)}

			<AddAttachmentModal
				visible={modalVisible}
				uploading={uploading}
				onClose={() => setModalVisible(false)}
				saveError={saveError}
				pickedImage={pickedImage}
				onPickImage={pickImage}
				selectedTypeLabel={selectedTypeLabel}
				onOpenTypePicker={() => setTypePickerVisible(true)}
				caption={caption}
				setCaption={setCaption}
				onSave={handleSave}
			/>

			<AttachmentTypePickerModal
				visible={typePickerVisible}
				onClose={() => setTypePickerVisible(false)}
				options={ATTACHMENT_TYPE_OPTIONS}
				attachmentType={attachmentType}
				onSelect={(value) => {
					setAttachmentType(value);
					setTypePickerVisible(false);
				}}
			/>
		</View>
	);
}
