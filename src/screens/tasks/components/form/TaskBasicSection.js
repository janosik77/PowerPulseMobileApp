import React from 'react';
import { TextInput } from 'react-native';
import theme from '../../../../theme';
import FormField from './FormField';
import styles from '../../styles/taskFormStyles';

export default function TaskBasicSection({ values, setField }) {
	return (
		<>
			<FormField label='Tytuł *'>
				<TextInput
					style={styles.input}
					value={values.title}
					onChangeText={(value) => setField('title', value)}
					placeholder='Task title'
					placeholderTextColor={theme.colors.muted}
				/>
			</FormField>

			<FormField label='Description'>
				<TextInput
					style={[styles.input, styles.textArea]}
					value={values.description}
					onChangeText={(value) => setField('description', value)}
					placeholder='Task description...'
					placeholderTextColor={theme.colors.muted}
					multiline
					textAlignVertical='top'
				/>
			</FormField>
		</>
	);
}
