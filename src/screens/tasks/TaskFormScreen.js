import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, ActivityIndicator, ScrollView } from 'react-native';
import theme from '../../theme';
import { useTaskForm } from './hooks/useTaskForm';
import TaskProjectSection from './components/form/TaskProjectSection';
import TaskBasicSection from './components/form/TaskBasicSection';
import TaskStatusPrioritySection from './components/form/TaskStatusPrioritySection';
import TaskScheduleSection from './components/form/TaskScheduleSection';
import TaskAssigneeSection from './components/form/TaskAssigneeSection';
import TaskFormActions from './components/form/TaskFormActions';
import styles from './styles/taskFormStyles';

export default function TaskFormScreen({ route, navigation }) {
	const {
		values,
		setField,
		employees,
		projects,
		loadingOptions,
		submitting,
		statusLabel,
		priorityLabel,
		employeeLabel,
		projectLabel,
		needsProjectPicker,
		handleSubmit,
		isEdit,
		lockEmployee,
	} = useTaskForm(route, navigation);

	if (loadingOptions) {
		return (
			<View style={styles.center}>
				<ActivityIndicator color={theme.colors.accent} size='large' />
			</View>
		);
	}

	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.container}
				keyboardShouldPersistTaps='handled'
			>
				<TaskProjectSection
					needsProjectPicker={needsProjectPicker}
					projectLabel={projectLabel}
					showProjectPicker={values.showProjectPicker}
					projects={projects}
					selectedProjectId={values.selectedProjectId}
					setField={setField}
				/>

				<TaskBasicSection values={values} setField={setField} />

				<TaskStatusPrioritySection
					values={values}
					statusLabel={statusLabel}
					priorityLabel={priorityLabel}
					setField={setField}
				/>

				<TaskScheduleSection values={values} setField={setField} />

				<TaskAssigneeSection
					values={values}
					lockEmployee={lockEmployee}
					employeeLabel={employeeLabel}
					employees={employees}
					showEmployeePicker={values.showEmployeePicker}
					setField={setField}
				/>

				<TaskFormActions
					isEdit={isEdit}
					submitting={submitting}
					onCancel={() => navigation.goBack()}
					onSubmit={handleSubmit}
				/>
			</ScrollView>
		</SafeAreaView>
	);
}
