import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import {
	createEmployeeAPI,
	updateEmployeeAPI,
} from '../../../services/employeeService';
import { uploadEmployeeAvatarAPI } from '../../../services/api';
import {
	getInitialAvatarPreview,
	getInitialEmployeeFormValues,
	prepareImageFileFromAsset,
} from '../utils/employeeFormHelpers';
import { validateEmployeeForm } from '../utils/employeeFormValidation';
import { mapEmployeeFormToPayload } from '../utils/employeeFormMapper';

export function useEmployeeForm() {
	const navigation = useNavigation();
	const route = useRoute();
	const { mode = 'create', employee: initial } = route.params ?? {};
	const isEdit = mode === 'edit';

	const [values, setValues] = useState(() =>
		getInitialEmployeeFormValues(initial),
	);
	const [saving, setSaving] = useState(false);
	const [avatarFile, setAvatarFile] = useState(null);
	const [avatarPreview, setAvatarPreview] = useState(
		getInitialAvatarPreview(initial),
	);

	const setField = useCallback((field, value) => {
		setValues((prev) => ({ ...prev, [field]: value }));
	}, []);

	useEffect(() => {
		navigation.setOptions({
			title: isEdit ? 'Edit Employee' : 'New Employee',
		});
	}, [isEdit, navigation]);

	const pickAvatar = useCallback(async () => {
		const { status: perm } =
			await ImagePicker.requestMediaLibraryPermissionsAsync();
		if (perm !== 'granted') {
			Alert.alert('Permission required', 'Access to photos is required.');
			return;
		}
		const result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ['images'],
			allowsEditing: true,
			aspectRatio: [1, 1],
			quality: 0.8,
		});
		if (result.canceled) return;
		const asset = result.assets ? result.assets[0] : result;
		const preparedFile = prepareImageFileFromAsset(asset);
		if (!preparedFile) return;
		setAvatarFile(preparedFile);
		setAvatarPreview(preparedFile.uri);
	}, []);

	const removeAvatar = useCallback(() => {
		setAvatarFile(null);
		setAvatarPreview(null);
	}, []);

	const handleSave = useCallback(async () => {
		const err = validateEmployeeForm(values, isEdit);
		if (err) {
			Alert.alert('Validation Error', err);
			return;
		}

		setSaving(true);
		try {
			let avatarUrl = initial?.person?.avatarUrl || initial?.avatarUrl || null;
            
			if (avatarFile) {
				try {
					const uploaded = await uploadEmployeeAvatarAPI(avatarFile);
					avatarUrl =
						uploaded?.url ||
						(typeof uploaded === 'string' ? uploaded : avatarUrl);
                        console.log(avatarUrl);
				} catch (uploadErr) {
					Alert.alert(
						'Upload failed',
						uploadErr?.message || 'Avatar upload failed',
					);
					setSaving(false);
					return;
				}
			}

			const payload = mapEmployeeFormToPayload(values, {
				isEdit,
				avatarUrl,
			});

			if (isEdit) {
				await updateEmployeeAPI(initial.id, payload);
				Alert.alert('Success', 'Employee data updated.', [
					{ text: 'OK', onPress: () => navigation.goBack() },
				]);
			} else {
				await createEmployeeAPI(payload);
				Alert.alert('Success', 'Employee added.', [
					{ text: 'OK', onPress: () => navigation.goBack() },
				]);
			}
		} catch (e) {
			Alert.alert('Error', e.message);
		} finally {
			setSaving(false);
		}
	}, [avatarFile, initial, isEdit, navigation, values]);

	return {
		mode,
		isEdit,
		values,
		setField,
		saving,
		avatarFile,
		avatarPreview,
		pickAvatar,
		removeAvatar,
		handleSave,
	};
}
