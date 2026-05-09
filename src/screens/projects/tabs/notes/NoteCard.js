import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import {
	updateProjectNoteAPI,
	deleteProjectNoteAPI,
} from '../../../../services/projectService';
import { NOTE_TYPE, NOTE_TYPE_LABELS } from '../../../../shared/utils/enums';
import { getUserEmployeeId, isAdmin } from '../../utils/projectDetailsHelpers';
import styles from '../../styles/projectDetailStyles';
import NoteEditModal from './NoteEditModal';
import AttachmentTypePickerModal from '../attachments/AttachmentTypePickerModal';

const NOTE_TYPE_OPTIONS = Object.entries(NOTE_TYPE).map(([numStr, key]) => ({
	value: parseInt(numStr, 10),
	label: NOTE_TYPE_LABELS[key] ?? key,
}));

export default function NoteCard({ note, user, onEdit, onDelete }) {
	const [expanded, setExpanded] = useState(false);
	const [editVisible, setEditVisible] = useState(false);
	const [editContent, setEditContent] = useState(note.content ?? '');
	const [editNoteType, setEditNoteType] = useState(note.noteType ?? 0);
	const [typePickerVisible, setTypePickerVisible] = useState(false);
	const [saving, setSaving] = useState(false);

	const typeKey = NOTE_TYPE[note.noteType];
	const typeLabel = (typeKey && NOTE_TYPE_LABELS[typeKey]) ?? typeKey ?? 'Note';
	const isLong = note.content && note.content.length > 120;
	const selectedTypeLabel =
		NOTE_TYPE_OPTIONS.find((opt) => opt.value === editNoteType)?.label ??
		'Select note type';

	const myId = getUserEmployeeId(user);
	const canManage =
		isAdmin(user) ||
		(note.createdByEmployeeId != null && note.createdByEmployeeId === myId);

	const handleDelete = () => {
		Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
			{ text: 'Cancel', style: 'cancel' },
			{
				text: 'Delete',
				style: 'destructive',
				onPress: async () => {
					try {
						await deleteProjectNoteAPI(note.id);
						onDelete?.(note.id);
					} catch (e) {
						Alert.alert('Error', e.message);
					}
				},
			},
		]);
	};

	const handleEditSave = async () => {
		if (!editContent.trim()) return;
		setSaving(true);
		try {
			await updateProjectNoteAPI(note.id, {
				content: editContent.trim(),
				noteType: editNoteType,
			});
			onEdit?.(note.id, {
				content: editContent.trim(),
				noteType: editNoteType,
			});
			setEditVisible(false);
		} catch (e) {
			Alert.alert('Error', e.message);
		} finally {
			setSaving(false);
		}
	};

	return (
		<>
			<TouchableOpacity
				style={styles.noteCard}
				onPress={() => isLong && setExpanded((v) => !v)}
				activeOpacity={isLong ? 0.75 : 1}
			>
				<View style={styles.noteHeader}>
					<View style={styles.noteTypeBadge}>
						<Text style={styles.noteTypeBadgeText}>{typeLabel}</Text>
					</View>
					{note.createdAt && (
						<Text style={styles.noteDate}>
							{new Date(note.createdAt).toLocaleDateString('en-GB')}
						</Text>
					)}
					<View style={{ flex: 1 }} />
					{isLong && (
						<Ionicons
							name={expanded ? 'chevron-up' : 'chevron-down'}
							size={14}
							color={theme.colors.muted}
							style={{ marginRight: canManage ? 6 : 0 }}
						/>
					)}
					{canManage && (
						<View style={styles.noteActions}>
							<TouchableOpacity
								onPress={(e) => {
									e.stopPropagation?.();
									setEditContent(note.content ?? '');
									setEditNoteType(note.noteType ?? 0);
									setEditVisible(true);
								}}
								hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
							>
								<Ionicons
									name='pencil-outline'
									size={15}
									color={theme.colors.accent}
								/>
							</TouchableOpacity>
							<TouchableOpacity
								onPress={(e) => {
									e.stopPropagation?.();
									handleDelete();
								}}
								hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
							>
								<Ionicons
									name='trash-outline'
									size={15}
									color={theme.colors.danger}
								/>
							</TouchableOpacity>
						</View>
					)}
				</View>
				<Text
					style={styles.noteContent}
					numberOfLines={expanded ? undefined : 3}
				>
					{note.content}
				</Text>
				{note.createdByEmployeeFullName && (
					<View style={styles.noteFooter}>
						<Ionicons
							name='person-outline'
							size={12}
							color={theme.colors.muted}
						/>
						<Text style={styles.noteAuthor}>
							{note.createdByEmployeeFullName}
						</Text>
					</View>
				)}
			</TouchableOpacity>

			<NoteEditModal
				visible={editVisible}
				onClose={() => setEditVisible(false)}
				editContent={editContent}
				setEditContent={setEditContent}
				saving={saving}
				onSave={handleEditSave}
				showTypeSelector
				selectedTypeLabel={selectedTypeLabel}
				onOpenTypePicker={() => setTypePickerVisible(true)}
			/>
			<AttachmentTypePickerModal
				visible={typePickerVisible}
				onClose={() => setTypePickerVisible(false)}
				options={NOTE_TYPE_OPTIONS}
				attachmentType={editNoteType}
				onSelect={(value) => {
					setEditNoteType(value);
					setTypePickerVisible(false);
				}}
			/>
		</>
	);
}
