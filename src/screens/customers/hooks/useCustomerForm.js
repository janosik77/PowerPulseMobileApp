import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { uploadCustomerAvatarAPI } from '../../../services/api';
import { useCustomers } from '../../../hooks/useCustomers';
import { mapCustomerFormToPayload } from '../utils/customerFormMapper';
import { validateCustomerForm } from '../utils/customerFormValidation';
import {
	buildInitialCustomerFormValues,
	buildInitialPreviews,
	pickImage,
} from '../utils/customerFormHelpers';

export function useCustomerForm({ route, navigation }) {
	const { mode = 'create', customer: initialCustomer = null } =
		route.params || {};
	const isEdit = mode === 'edit';

	const [values, setValues] = useState(() =>
		buildInitialCustomerFormValues(initialCustomer),
	);
	const [companyImage, setCompanyImage] = useState(null);
	const [contactImage, setContactImage] = useState(null);
	const [removeCompanyAvatar, setRemoveCompanyAvatar] = useState(false);
	const [removeContactAvatar, setRemoveContactAvatar] = useState(false);
	const previews = buildInitialPreviews(initialCustomer);
	const [companyPreview, setCompanyPreview] = useState(previews.companyPreview);
	const [contactPreview, setContactPreview] = useState(previews.contactPreview);
	const [submitting, setSubmitting] = useState(false);
	const [showStatusPicker, setShowStatusPicker] = useState(false);

	const { dispatchCreateCustomer, dispatchUpdateCustomer } = useCustomers();

	const setField = useCallback((field, value) => {
		setValues((prev) => ({ ...prev, [field]: value }));
	}, []);

	useEffect(() => {
		if (isEdit && initialCustomer) {
			setValues((prev) => ({
				...prev,
				companyName: initialCustomer.companyName || '',
				taxId: initialCustomer.taxId || '',
				phoneNumber: initialCustomer.phoneNumber || '',
			}));
			setCompanyPreview(
				initialCustomer?.avatarUrl ? previews.companyPreview : '',
			);
		}
	}, [isEdit, initialCustomer, previews.companyPreview]);

	const pickCompanyImage = useCallback(async () => {
		setRemoveCompanyAvatar(false);
		await pickImage(setCompanyImage, setCompanyPreview);
	}, []);

	const pickContactImage = useCallback(async () => {
		setRemoveContactAvatar(false);
		await pickImage(setContactImage, setContactPreview);
	}, []);

	const removeCompanyImage = useCallback(() => {
		setCompanyImage(null);
		setCompanyPreview('');
		setRemoveCompanyAvatar(true);
	}, []);

	const removeContactImage = useCallback(() => {
		setContactImage(null);
		setContactPreview('');
		setRemoveContactAvatar(true);
	}, []);

	const handleSubmit = useCallback(async () => {
		const validationError = validateCustomerForm(values);
		if (validationError) {
			Alert.alert('Validation', validationError);
			return;
		}

		setSubmitting(true);
		try {
			let companyAvatarUrl = removeCompanyAvatar
				? null
				: initialCustomer?.avatarUrl || '';

			if (companyImage) {
				try {
					const uploaded = await uploadCustomerAvatarAPI(companyImage);
					companyAvatarUrl =
						uploaded?.url ||
						(typeof uploaded === 'string' ? uploaded : companyAvatarUrl);
				} catch (uploadErr) {
					Alert.alert(
						'Upload failed',
						uploadErr?.message || 'Company avatar upload failed',
					);
					setSubmitting(false);
					return;
				}
			}

			let contactAvatarUrl = removeContactAvatar
				? null
				: initialCustomer?.contactPerson?.avatarUrl || '';

			if (contactImage) {
				try {
					const uploadedContact = await uploadCustomerAvatarAPI(contactImage);
					contactAvatarUrl =
						uploadedContact?.url ||
						(typeof uploadedContact === 'string'
							? uploadedContact
							: contactAvatarUrl);
				} catch (uploadErr) {
					Alert.alert(
						'Upload failed',
						uploadErr?.message || 'Contact avatar upload failed',
					);
					setSubmitting(false);
					return;
				}
			}

			const payload = mapCustomerFormToPayload(values, {
				companyAvatarUrl,
				contactAvatarUrl,
				companyAvatarTouched: !!companyImage || removeCompanyAvatar,
				contactAvatarTouched: !!contactImage || removeContactAvatar,
			});

			if (isEdit && initialCustomer) {
				const result = await dispatchUpdateCustomer(
					initialCustomer.id,
					payload,
				);
				if (result.error) {
					Alert.alert('Error', 'Failed to update customer.');
					setSubmitting(false);
					return;
				}
				navigation.goBack();
			} else {
				const result = await dispatchCreateCustomer(payload);
				if (result.error) {
					Alert.alert('Error', 'Failed to create customer.');
					setSubmitting(false);
					return;
				}
				navigation.goBack();
			}
		} finally {
			setSubmitting(false);
		}
	}, [
		values,
		initialCustomer,
		companyImage,
		contactImage,
		removeCompanyAvatar,
		removeContactAvatar,
		isEdit,
		dispatchUpdateCustomer,
		dispatchCreateCustomer,
		navigation,
	]);

	return {
		isEdit,
		values,
		setField,
		companyImage,
		companyPreview,
		contactImage,
		contactPreview,
		submitting,
		showStatusPicker,
		setShowStatusPicker,
		pickCompanyImage,
		pickContactImage,
		removeCompanyImage,
		removeContactImage,
		handleSubmit,
		uploadCustomerAvatarAPI,
		dispatchCreateCustomer,
		dispatchUpdateCustomer,
		goBack: navigation.goBack,
	};
}
