import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
	View,
	ScrollView,
	ActivityIndicator,
	Platform,
	KeyboardAvoidingView,
} from 'react-native';
import { useSelector } from 'react-redux';
import {
	PROJECT_STATUS,
	PROJECT_STATUS_LABELS,
	getEnumLabel,
} from '../../shared/utils/enums';
import theme from '../../theme';
import styles from './styles/projectFormStyles';
import { useProjectOptions } from './hooks/useProjectOptions';
import { useProjectForm } from './hooks/useProjectForm';
import { getLabelById } from './utils/projectFormHelpers';
import ProjectPhotoPicker from './components/ProjectPhotoPicker';
import ProjectBasicSection from './components/ProjectBasicSection';
import ProjectAddressSection from './components/ProjectAddressSection';
import ProjectActions from './components/ProjectActions';

export default function ProjectFormScreen({ route, navigation }) {
	const { user } = useSelector((state) => state.auth);
	const employeeId = user?.employeeId ?? user?.id ?? user?.userId;
	const { customers, employees, loadingOptions } = useProjectOptions();
	const {
		isEdit,
		loadingProject,
		submitting,
		values,
		setField,
		avatarPreview,
		pickAvatar,
		removeAvatar,
		handleSubmit,
	} = useProjectForm({
		route,
		navigation,
		employeeId,
		customers,
		employees,
	});

	const [showStatusPicker, setShowStatusPicker] = useState(false);
	const [showCustomerPicker, setShowCustomerPicker] = useState(false);
	const [showEmployeePicker, setShowEmployeePicker] = useState(false);

	if (loadingOptions || loadingProject) {
		return (
			<View style={styles.center}>
				<ActivityIndicator color={theme.colors.accent} size='large' />
			</View>
		);
	}

	const selectedStatusLabel = getEnumLabel(
		values.status,
		PROJECT_STATUS,
		PROJECT_STATUS_LABELS,
	);
	const selectedCustomerLabel = values.customerId
		? getLabelById(customers, values.customerId) ||
			`Customer #${values.customerId}`
		: 'Select customer...';
	const selectedEmployeeLabel = values.responsibleEmployeeId
		? getLabelById(employees, values.responsibleEmployeeId) ||
			`Employee #${values.responsibleEmployeeId}`
		: 'None (optional)';

	return (
		<KeyboardAvoidingView
			style={styles.safe}
			behavior={Platform.OS === 'ios' ? 'padding' : undefined}
		>
			<SafeAreaView style={styles.safe}>
				<ScrollView
					contentContainerStyle={styles.container}
					keyboardShouldPersistTaps='handled'
					showsVerticalScrollIndicator={false}
				>
					<ProjectPhotoPicker
						avatarPreview={avatarPreview}
						onPick={pickAvatar}
						onRemove={removeAvatar}
					/>

					<ProjectBasicSection
						values={values}
						setField={setField}
						statusLabel={selectedStatusLabel}
						customerLabel={selectedCustomerLabel}
						employeeLabel={selectedEmployeeLabel}
						customers={customers}
						employees={employees}
						showStatusPicker={showStatusPicker}
						setShowStatusPicker={setShowStatusPicker}
						showCustomerPicker={showCustomerPicker}
						setShowCustomerPicker={setShowCustomerPicker}
						showEmployeePicker={showEmployeePicker}
						setShowEmployeePicker={setShowEmployeePicker}
					/>

					<ProjectAddressSection values={values} setField={setField} />

					<ProjectActions
						isEdit={isEdit}
						submitting={submitting}
						onCancel={() => navigation.goBack()}
						onSubmit={handleSubmit}
					/>
				</ScrollView>
			</SafeAreaView>
		</KeyboardAvoidingView>
	);
}
