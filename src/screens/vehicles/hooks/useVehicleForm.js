import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
	createVehicleAPI,
	updateVehicleAPI,
} from '../../../services/vehicleService';
import { uploadVehiclePhotoAPI } from '../../../services/api';
import {
	getInitialVehicleFormValues,
	hasActiveVehicleAssignment,
	prepareImageFileFromAsset,
	getPhotoPreviewFromVehicle,
} from '../utils/vehicleFormHelpers';
import { validateVehicleForm } from '../utils/vehicleFormValidation';
import { mapVehicleFormToPayload } from '../utils/vehicleFormMapper';

export default function useVehicleForm() {
	const navigation = useNavigation();
	const route = useRoute();
	const { mode = 'create', vehicle: initialVehicle } = route.params ?? {};
	const isEdit = mode === 'edit';

	const [values, setValues] = useState(() =>
		getInitialVehicleFormValues(initialVehicle),
	);
	const [photoFile, setPhotoFile] = useState(null);
	const [photoPreview, setPhotoPreview] = useState(
		getPhotoPreviewFromVehicle(initialVehicle),
	);
	const [saving, setSaving] = useState(false);

	useEffect(() => {
		setValues(getInitialVehicleFormValues(initialVehicle));
		setPhotoFile(null);
		setPhotoPreview(getPhotoPreviewFromVehicle(initialVehicle));
	}, [initialVehicle]);

	useEffect(() => {
		navigation.setOptions({ title: isEdit ? 'Edit Vehicle' : 'New Vehicle' });
	}, [isEdit, navigation]);

	const setField = useCallback((field, value) => {
		setValues((current) => ({ ...current, [field]: value }));
	}, []);

	const pickPhoto = useCallback(async () => {
		const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
		if (status !== 'granted') {
			Alert.alert('Permission required', 'Access to photos is required.');
			return;
		}

		const result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ['images'],
			allowsEditing: true,
			aspectRatio: [1, 1],
			quality: 0.7,
		});

		if (result.canceled) return;

		const asset = result.assets ? result.assets[0] : result;
		const file = prepareImageFileFromAsset(asset);
		if (!file) return;

		setPhotoFile(file);
		setPhotoPreview(file.uri);
	}, []);

	const removePhoto = useCallback(() => {
		setPhotoFile(null);
		setPhotoPreview(null);
	}, []);

	const handleSave = useCallback(async () => {
		const validationError = validateVehicleForm(values);
		if (validationError) {
			Alert.alert('Validation Error', validationError);
			return;
		}

		if (!photoPreview && !photoFile) {
			Alert.alert('Validation Error', 'Vehicle photo is required.');
			return;
		}

		setSaving(true);
		try {
			let photoUrl = initialVehicle?.url || null;
			if (photoFile) {
				try {
					const uploaded = await uploadVehiclePhotoAPI(photoFile);
					photoUrl =
						uploaded?.url ||
						(typeof uploaded === 'string' ? uploaded : photoUrl);
				} catch (uploadError) {
					Alert.alert(
						'Upload failed',
						uploadError?.message || 'Photo upload failed',
					);
					setSaving(false);
					return;
				}
			}

			const payload = mapVehicleFormToPayload(values, {
				photoUrl,
				hasActiveAssignment: hasActiveVehicleAssignment(initialVehicle),
				initialStatus: initialVehicle?.status ?? 0,
			});

			if (isEdit) {
				await updateVehicleAPI(initialVehicle.id, payload);
				Alert.alert('Success', 'Vehicle updated.', [
					{ text: 'OK', onPress: () => navigation.goBack() },
				]);
			} else {
				await createVehicleAPI(payload);
				Alert.alert('Success', 'Vehicle added.', [
					{ text: 'OK', onPress: () => navigation.goBack() },
				]);
			}
		} catch (error) {
			Alert.alert('Error', error.message);
		} finally {
			setSaving(false);
		}
	}, [initialVehicle, isEdit, navigation, photoFile, photoPreview, values]);

	return {
		isEdit,
		values,
		setField,
		hasActiveAssignment: hasActiveVehicleAssignment(initialVehicle),
		photoFile,
		photoPreview,
		saving,
		pickPhoto,
		removePhoto,
		handleSave,
		goBack: navigation.goBack,
	};
}
