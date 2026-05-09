import React from 'react';
import { TextInput, View } from 'react-native';
import theme from '../../../../theme';
import FormField from './FormField';
import styles from '../../styles/taskFormStyles';

export default function TaskScheduleSection({ values, setField }) {
	return (
		<View style={styles.row}>
			<View style={{ flex: 1 }}>
				<FormField label='Due Date'>
					<TextInput
						style={styles.input}
						value={values.dueAt}
						onChangeText={(value) => setField('dueAt', value)}
						placeholder='YYYY-MM-DD'
						placeholderTextColor={theme.colors.muted}
					/>
				</FormField>
			</View>
			<View style={{ flex: 1 }}>
				<FormField label='Est. Hours'>
					<TextInput
						style={styles.input}
						value={values.estimatedHours}
						onChangeText={(value) => setField('estimatedHours', value)}
						placeholder='0'
						placeholderTextColor={theme.colors.muted}
						keyboardType='number-pad'
					/>
				</FormField>
			</View>
		</View>
	);
}
