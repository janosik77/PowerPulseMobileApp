import React from 'react';
import { View } from 'react-native';
import PickerField from './PickerField';
import { TASK_STATUSES } from '../../constants/taskStatusOptions';
import { TASK_PRIORITIES } from '../../constants/taskPriorityOptions';
import styles from '../../styles/taskFormStyles';

export default function TaskStatusPrioritySection({
	values,
	statusLabel,
	priorityLabel,
	setField,
}) {
	return (
		<View style={styles.row}>
			<View style={{ flex: 1 }}>
				<PickerField
					label='Status'
					value={statusLabel}
					open={values.showStatusPicker}
					onToggle={() =>
						setField('showStatusPicker', !values.showStatusPicker)
					}
					options={TASK_STATUSES.map((status) => ({
						key: status.value,
						value: status.value,
						label: status.label,
						active: values.status === status.value,
					}))}
					onSelect={(statusValue) => {
						setField('status', statusValue);
						setField('showStatusPicker', false);
					}}
				/>
			</View>

			<View style={{ flex: 1 }}>
				<PickerField
					label='Priority'
					value={priorityLabel}
					open={values.showPriorityPicker}
					onToggle={() =>
						setField('showPriorityPicker', !values.showPriorityPicker)
					}
					options={TASK_PRIORITIES.map((priority) => ({
						key: priority.value,
						value: priority.value,
						label: priority.label,
						active: values.priority === priority.value,
					}))}
					onSelect={(priorityValue) => {
						setField('priority', priorityValue);
						setField('showPriorityPicker', false);
					}}
				/>
			</View>
		</View>
	);
}
