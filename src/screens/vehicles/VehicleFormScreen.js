import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import useVehicleForm from './hooks/useVehicleForm';
import styles from './styles/vehicleFormStyles';
import VehiclePhotoPicker from './components/form/VehiclePhotoPicker';
import VehicleDetailsSection from './components/form/VehicleDetailsSection';
import VehicleMileageSection from './components/form/VehicleMileageSection';
import VehicleStatusSection from './components/form/VehicleStatusSection';
import VehicleFormActions from './components/form/VehicleFormActions';

export default function VehicleFormScreen() {
	const {
		isEdit,
		values,
		setField,
		hasActiveAssignment,
		photoPreview,
		saving,
		pickPhoto,
		removePhoto,
		handleSave,
		goBack,
	} = useVehicleForm();

	return (
		<KeyboardAvoidingView
			style={styles.screen}
			behavior={Platform.OS === 'ios' ? 'padding' : undefined}
		>
			<ScrollView
				contentContainerStyle={styles.container}
				keyboardShouldPersistTaps='handled'
				showsVerticalScrollIndicator={false}
			>
				<VehiclePhotoPicker
					photoPreview={photoPreview}
					onPickPhoto={pickPhoto}
					onRemovePhoto={removePhoto}
				/>
				<VehicleDetailsSection values={values} setField={setField} />
				<VehicleMileageSection values={values} setField={setField} />
				<VehicleStatusSection
					value={values.status}
					onChange={(nextStatus) => setField('status', nextStatus)}
					hasActiveAssignment={hasActiveAssignment}
				/>
				<VehicleFormActions
					isEdit={isEdit}
					saving={saving}
					onCancel={goBack}
					onSave={handleSave}
				/>
			</ScrollView>
		</KeyboardAvoidingView>
	);
}
