import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useEmployeeForm } from './hooks/useEmployeeForm';
import { ROLES, ACCOUNT_STATUS_OPTIONS } from './constants/employeeRoleOptions';
import { EMP_STATUSES } from './constants/employeeStatusOptions';
import EmployeeAvatarPicker from './components/form/EmployeeAvatarPicker';
import EmployeePersonalSection from './components/form/EmployeePersonalSection';
import EmployeeAddressSection from './components/form/EmployeeAddressSection';
import EmployeeAccountSection from './components/form/EmployeeAccountSection';
import EmployeeEmploymentSection from './components/form/EmployeeEmploymentSection';
import EmployeeFormActions from './components/form/EmployeeFormActions';
import styles from './styles/employeeFormStyles';

export default function EmployeeFormScreen() {
	const navigation = useNavigation();
	const {
		isEdit,
		values,
		setField,
		saving,
		avatarPreview,
		pickAvatar,
		removeAvatar,
		handleSave,
	} = useEmployeeForm();

	return (
		<KeyboardAvoidingView
			style={styles.keyboardContainer}
			behavior={Platform.OS === 'ios' ? 'padding' : undefined}
		>
			<ScrollView
				contentContainerStyle={styles.container}
				keyboardShouldPersistTaps='handled'
				showsVerticalScrollIndicator={false}
			>
				<EmployeeAvatarPicker
					avatarPreview={avatarPreview}
					onPickAvatar={pickAvatar}
					onRemoveAvatar={removeAvatar}
				/>

				<EmployeePersonalSection
					values={values}
					setField={setField}
					isEdit={isEdit}
				/>

				<EmployeeAddressSection values={values} setField={setField} />

				<EmployeeAccountSection
					values={values}
					setField={setField}
					isEdit={isEdit}
					roleOptions={ROLES}
					accountStatusOptions={ACCOUNT_STATUS_OPTIONS}
				/>

				<EmployeeEmploymentSection
					values={values}
					setField={setField}
					employeeStatusOptions={EMP_STATUSES}
				/>

				<EmployeeFormActions
					isEdit={isEdit}
					saving={saving}
					onCancel={() => navigation.goBack()}
					onSave={handleSave}
				/>
			</ScrollView>
		</KeyboardAvoidingView>
	);
}
