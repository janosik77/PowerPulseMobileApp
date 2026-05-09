import React from 'react';
import { Text } from 'react-native';
import Input from '../../../../shared/components/Input';
import { CUSTOMER_STATUSES } from '../../constants/customerStatusOptions';
import CustomerImagePicker from './CustomerImagePicker';
import StatusSelect from './StatusSelect';
import styles from '../../styles/customerFormStyles';

export default function CustomerCompanySection({
	values,
	setField,
	companyPreview,
	pickCompanyImage,
	removeCompanyImage,
	showStatusPicker,
	setShowStatusPicker,
}) {
	return (
		<>
			<Text style={styles.sectionLabel}>Company</Text>
			<CustomerImagePicker
				preview={companyPreview}
				placeholderText='Add photo'
				onPick={pickCompanyImage}
				onRemove={removeCompanyImage}
			/>

			<Text style={styles.label}>Company name *</Text>
			<Input
				style={styles.input}
				value={values.companyName}
				onChangeText={(v) => setField('companyName', v)}
			/>

			<Text style={styles.label}>Tax ID (NIP) *</Text>
			<Input
				style={styles.input}
				value={values.taxId}
				onChangeText={(v) => setField('taxId', v)}
			/>

			<Text style={styles.label}>Phone</Text>
			<Input
				style={styles.input}
				value={values.phoneNumber}
				onChangeText={(v) => setField('phoneNumber', v)}
				keyboardType='phone-pad'
			/>

			<StatusSelect
				status={values.status}
				showStatusPicker={showStatusPicker}
				onToggle={() => setShowStatusPicker((v) => !v)}
				onSelect={(nextStatus) => {
					setField('status', nextStatus);
					setShowStatusPicker(false);
				}}
				options={CUSTOMER_STATUSES}
			/>
		</>
	);
}
