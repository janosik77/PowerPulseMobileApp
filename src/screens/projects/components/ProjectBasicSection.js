import React from 'react';
import { View, TextInput } from 'react-native';
import {
	PROJECT_STATUS,
	PROJECT_STATUS_LABELS,
} from '../../../shared/utils/enums';
import styles from '../styles/projectFormStyles';
import SectionTitle from './SectionTitle';
import Field from './Field';
import StyledInput, { styledInputStyles } from './StyledInput';
import SelectField from './SelectField';

const PROJECT_STATUS_OPTIONS = Object.entries(PROJECT_STATUS).map(
	([value, key]) => ({
		value: Number(value),
		label: PROJECT_STATUS_LABELS[key] ?? key,
	}),
);

export default function ProjectBasicSection({
	values,
	setField,
	statusLabel,
	customerLabel,
	employeeLabel,
	customers,
	employees,
	showStatusPicker,
	setShowStatusPicker,
	showCustomerPicker,
	setShowCustomerPicker,
	showEmployeePicker,
	setShowEmployeePicker,
}) {
	return (
		<>
			<SectionTitle title='Basic Information' />

			<Field label='Project Name' required>
				<StyledInput
					value={values.name}
					onChangeText={(v) => setField('name', v)}
					placeholder='Project name'
				/>
			</Field>

			<View style={styles.row}>
				<View style={styles.flex1}>
					<Field label='Project Code' required>
						<StyledInput
							value={values.code}
							onChangeText={(v) => setField('code', v)}
							placeholder='PP-001'
							autoCapitalize='characters'
						/>
					</Field>
				</View>
				<View style={styles.flex1}>
					<SelectField
						label='Status'
						required
						value={statusLabel}
						placeholder='Select status...'
						open={showStatusPicker}
						onToggle={() => setShowStatusPicker((v) => !v)}
						options={PROJECT_STATUS_OPTIONS.map((s) => ({
							value: s.value,
							label: s.label,
							active: values.status === s.value,
						}))}
						onSelect={(nextStatus) => {
							setField('status', nextStatus);
							setShowStatusPicker(false);
						}}
						nestedScrollEnabled={false}
					/>
				</View>
			</View>

			<SelectField
				label='Customer'
				required
				value={values.customerId ? customerLabel : ''}
				placeholder='Select customer...'
				open={showCustomerPicker}
				onToggle={() => setShowCustomerPicker((v) => !v)}
				options={customers.map((c) => ({
					value: c.id,
					label: c.name,
					active: values.customerId === c.id,
				}))}
				onSelect={(customerId) => {
					setField('customerId', customerId);
					setShowCustomerPicker(false);
				}}
			/>

			<SelectField
				label='Responsible Employee'
				value={values.responsibleEmployeeId ? employeeLabel : ''}
				placeholder='None (optional)'
				open={showEmployeePicker}
				onToggle={() => setShowEmployeePicker((v) => !v)}
				noneOption={{
					label: 'None',
					active: !values.responsibleEmployeeId,
					onPress: () => {
						setField('responsibleEmployeeId', null);
						setShowEmployeePicker(false);
					},
				}}
				options={employees.map((e) => ({
					value: e.id,
					label: e.name,
					active: values.responsibleEmployeeId === e.id,
				}))}
				onSelect={(responsibleEmployeeId) => {
					setField('responsibleEmployeeId', responsibleEmployeeId);
					setShowEmployeePicker(false);
				}}
			/>

			<View style={styles.row}>
				<View style={styles.flex1}>
					<Field label='Start Date'>
						<StyledInput
							value={values.startDate}
							onChangeText={(v) => setField('startDate', v)}
							placeholder='YYYY-MM-DD'
							autoCapitalize='none'
						/>
					</Field>
				</View>
				<View style={styles.flex1}>
					<Field label='End Date'>
						<StyledInput
							value={values.endDate}
							onChangeText={(v) => setField('endDate', v)}
							placeholder='YYYY-MM-DD'
							autoCapitalize='none'
						/>
					</Field>
				</View>
			</View>

			<Field label='Description / note'>
				<TextInput
					style={[styledInputStyles.input, styles.textArea]}
					value={values.description}
					onChangeText={(v) => setField('description', v)}
					placeholder='Project description...'
					placeholderTextColor={styles.selectBtnTextMuted.color}
					multiline
					numberOfLines={3}
					textAlignVertical='top'
					autoCapitalize='sentences'
				/>
			</Field>
		</>
	);
}
