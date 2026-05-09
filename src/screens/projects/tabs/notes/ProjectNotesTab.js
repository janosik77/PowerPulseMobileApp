import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import { createProjectNoteAPI } from '../../../../services/projectService';
import { NOTE_TYPE, NOTE_TYPE_LABELS } from '../../../../shared/utils/enums';
import { getUserEmployeeId } from '../../utils/projectDetailsHelpers';
import styles from '../../styles/projectDetailStyles';
import EmptyTabState from '../../components/EmptyTabState';
import NoteCard from './NoteCard';
import NoteEditModal from './NoteEditModal';
import AttachmentTypePickerModal from '../attachments/AttachmentTypePickerModal';

const NOTE_TYPE_OPTIONS = Object.entries(NOTE_TYPE).map(([numStr, key]) => ({
	value: parseInt(numStr, 10),
	label: NOTE_TYPE_LABELS[key] ?? key,
}));

export default function ProjectNotesTab({
	notes,
	projectId,
	user,
	onCreate,
	onEdit,
	onDelete,
}) {
	const [createVisible, setCreateVisible] = useState(false);
	const [newContent, setNewContent] = useState('');
	const [newNoteType, setNewNoteType] = useState(0);
	const [typePickerVisible, setTypePickerVisible] = useState(false);
	const [creating, setCreating] = useState(false);
	const list = notes ?? [];
	const employeeId = getUserEmployeeId(user);
	const selectedTypeLabel =
		NOTE_TYPE_OPTIONS.find((opt) => opt.value === newNoteType)?.label ??
		'Select note type';

	const openCreateModal = () => {
		setNewContent('');
		setNewNoteType(0);
		setCreateVisible(true);
	};

	const handleCreateNote = async () => {
		const content = newContent.trim();
		if (!content) {
			Alert.alert('Validation', 'Note content is required.');
			return;
		}

		setCreating(true);
		try {
			const created = await createProjectNoteAPI(
				projectId,
				{
					content,
					noteType: newNoteType,
				},
				employeeId,
			);
			onCreate?.(
				created ?? {
					id: Date.now(),
					content,
					noteType: newNoteType,
					createdAt: new Date().toISOString(),
				},
			);
			setCreateVisible(false);
		} catch (e) {
			Alert.alert('Error', e.message);
		} finally {
			setCreating(false);
		}
	};

	const hasNotes = list.length > 0;

	return (
		<View>
			<View style={styles.taskSectionHeader}>
				<Text style={styles.taskSectionTitle}>
					Notes{hasNotes ? ` (${list.length})` : ''}
				</Text>
				<TouchableOpacity
					style={styles.taskAddBtn}
					onPress={openCreateModal}
					activeOpacity={0.75}
				>
					<Ionicons name='add' size={16} color={theme.colors.accent} />
					<Text style={styles.taskAddBtnText}>Add note</Text>
				</TouchableOpacity>
			</View>

			{hasNotes ? (
				<View style={styles.taskList}>
					{list.map((note) => (
						<NoteCard
							key={note.id}
							note={note}
							user={user}
							onEdit={onEdit}
							onDelete={onDelete}
						/>
					))}
				</View>
			) : (
				<EmptyTabState
					icon='document-text-outline'
					text='No notes for this project.'
				/>
			)}

			<NoteEditModal
				visible={createVisible}
				onClose={() => setCreateVisible(false)}
				editContent={newContent}
				setEditContent={setNewContent}
				saving={creating}
				onSave={handleCreateNote}
				title='Add Note'
				placeholder='Type your note...'
				saveLabel='Create'
				showTypeSelector
				selectedTypeLabel={selectedTypeLabel}
				onOpenTypePicker={() => setTypePickerVisible(true)}
			/>
			<AttachmentTypePickerModal
				visible={typePickerVisible}
				onClose={() => setTypePickerVisible(false)}
				options={NOTE_TYPE_OPTIONS}
				attachmentType={newNoteType}
				onSelect={(value) => {
					setNewNoteType(value);
					setTypePickerVisible(false);
				}}
			/>
		</View>
	);
}
