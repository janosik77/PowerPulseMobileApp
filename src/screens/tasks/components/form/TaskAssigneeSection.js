import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import FormField from './FormField';
import PickerField from './PickerField';
import styles from '../../styles/taskFormStyles';

export default function TaskAssigneeSection({
	values,
	lockEmployee,
	employeeLabel,
	employees,
	showEmployeePicker,
	setField,
}) {
	return (
		<>
			{lockEmployee ? (
				<FormField label='Przypisany pracownik'>
					<View style={[styles.selectBtn, styles.selectBtnLocked]}>
						<Ionicons
							name='person-outline'
							size={14}
							color={theme.colors.accent}
							style={{ marginRight: 6 }}
						/>
						<Text style={styles.selectBtnText}>{employeeLabel}</Text>
						<Ionicons
							name='lock-closed-outline'
							size={13}
							color={theme.colors.muted}
						/>
					</View>
				</FormField>
			) : (
				<PickerField
					label='Przypisany pracownik'
					value={employeeLabel}
					open={showEmployeePicker}
					onToggle={() => setField('showEmployeePicker', !showEmployeePicker)}
					placeholderMuted={!values.assignedToEmployeeId}
					options={[
						{
							key: 'none',
							value: null,
							label: 'Nieprzypisany',
							active: !values.assignedToEmployeeId,
						},
						...employees.map((employee) => ({
							key: employee.id,
							value: employee.id,
							label: employee.name,
							active: values.assignedToEmployeeId === employee.id,
						})),
					]}
					onSelect={(employeeId) => {
						setField('assignedToEmployeeId', employeeId);
						setField('showEmployeePicker', false);
					}}
					scrollable
					maxHeight={200}
				/>
			)}
		</>
	);
}
