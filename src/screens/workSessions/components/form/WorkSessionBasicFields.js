import React from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/workSessionFormStyles';

export default function WorkSessionBasicFields({
	isEdit,
	values,
	setField,
	isAdmin,
	error,
}) {
	return (
		<>
			<Text style={styles.sectionTitle}>
				{isEdit ? 'Edit Work Session' : 'New Work Session'}
			</Text>

			<Text style={styles.label}>Project *</Text>
			<TouchableOpacity
				style={styles.selectRow}
				onPress={() => setField('projectPickerOpen', true)}
				activeOpacity={0.8}
			>
				<Text
					style={values.project ? styles.selectValue : styles.selectPlaceholder}
				>
					{values.project ? values.project.name : 'Select project...'}
				</Text>
				<Ionicons name='chevron-down' size={18} color={theme.colors.muted} />
			</TouchableOpacity>

			<Text style={styles.label}>Employee *</Text>
			{isAdmin ? (
				<TouchableOpacity
					style={styles.selectRow}
					onPress={() => setField('employeePickerOpen', true)}
					activeOpacity={0.8}
				>
					<Text
						style={
							values.employee ? styles.selectValue : styles.selectPlaceholder
						}
					>
						{values.employee ? values.employee.name : 'Select employee...'}
					</Text>
					<Ionicons name='chevron-down' size={18} color={theme.colors.muted} />
				</TouchableOpacity>
			) : (
				<View style={[styles.selectRow, { opacity: 0.6 }]}>
					<Text style={styles.selectValue}>{values.employee?.name ?? '—'}</Text>
					<Ionicons
						name='lock-closed-outline'
						size={16}
						color={theme.colors.muted}
					/>
				</View>
			)}

			<Text style={styles.label}>Rozpoczęcie * (DD.MM.RRRR HH:MM)</Text>
			<TextInput
				style={styles.input}
				value={values.startedAt}
				onChangeText={(value) => setField('startedAt', value)}
				placeholder='np. 09.05.2026 07:11'
				placeholderTextColor={theme.colors.muted}
			/>

			<Text style={styles.label}>
				Zakończenie (opcjonalne) (DD.MM.RRRR HH:MM)
			</Text>
			<TextInput
				style={styles.input}
				value={values.endedAt}
				onChangeText={(value) => setField('endedAt', value)}
				placeholder='np. 09.05.2026 10:36'
				placeholderTextColor={theme.colors.muted}
			/>

			<Text style={styles.label}>Note</Text>
			<TextInput
				style={[styles.input, styles.textarea]}
				value={values.note}
				onChangeText={(value) => setField('note', value)}
				placeholder='Optional note...'
				placeholderTextColor={theme.colors.muted}
				multiline
				numberOfLines={4}
				textAlignVertical='top'
			/>

			{error ? <Text style={styles.errorText}>{error}</Text> : null}
		</>
	);
}
