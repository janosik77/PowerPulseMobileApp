import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
	ActivityIndicator,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	View,
} from 'react-native';
import theme from '../../theme';
import useWorkSessionForm from './hooks/useWorkSessionForm';
import WorkSessionBasicFields from './components/form/WorkSessionBasicFields';
import WorkSessionActions from './components/form/WorkSessionActions';
import PickerModal from './components/form/PickerModal';
import styles from './styles/workSessionFormStyles';

export default function WorkSessionFormScreen({ navigation }) {
	const {
		isEdit,
		isAdmin,
		values,
		setField,
		projects,
		employees,
		loadingData,
		saving,
		error,
		handleSave,
		handleCancel,
		handleSelectProject,
		handleSelectEmployee,
	} = useWorkSessionForm({ navigation });

	if (loadingData) {
		return (
			<SafeAreaView style={styles.safe}>
				<View style={styles.center}>
					<ActivityIndicator size='large' color={theme.colors.accent} />
				</View>
			</SafeAreaView>
		);
	}

	return (
		<SafeAreaView style={styles.safe}>
			<KeyboardAvoidingView
				style={{ flex: 1 }}
				behavior={Platform.OS === 'ios' ? 'padding' : undefined}
			>
				<ScrollView
					contentContainerStyle={styles.scroll}
					keyboardShouldPersistTaps='handled'
				>
					<WorkSessionBasicFields
						isEdit={isEdit}
						values={values}
						setField={setField}
						isAdmin={isAdmin}
						error={error}
					/>
					<WorkSessionActions
						saving={saving}
						onCancel={handleCancel}
						onSave={handleSave}
					/>
				</ScrollView>
			</KeyboardAvoidingView>

			<PickerModal
				visible={values.projectPickerOpen}
				title='Select Project'
				items={projects}
				labelKey='name'
				onSelect={handleSelectProject}
				onClose={() => setField('projectPickerOpen', false)}
			/>
			{isAdmin && (
				<PickerModal
					visible={values.employeePickerOpen}
					title='Select Employee'
					items={employees}
					labelKey='name'
					onSelect={handleSelectEmployee}
					onClose={() => setField('employeePickerOpen', false)}
				/>
			)}
		</SafeAreaView>
	);
}
