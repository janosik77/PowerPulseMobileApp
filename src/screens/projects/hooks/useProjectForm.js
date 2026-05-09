import { useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {
	createProjectAPI,
	fetchProjectByIdAPI,
	updateProjectAPI,
} from '../../../services/projectService';
import { resolveMediaUrl, uploadFileAPI } from '../../../services/api';
import {
	getIdByName,
	parseAddressFromText,
	toDateInput,
} from '../utils/projectFormHelpers';
import { validateProjectForm } from '../utils/projectFormValidation';
import { mapProjectFormToPayload } from '../utils/projectFormMapper';

function buildInitialValues(project) {
	const address = parseAddressFromText(project?.address);
	return {
		name: project?.name ?? '',
		code: project?.code ?? '',
		status: project?.status ?? 1,
		customerId: project?.customerId ?? project?.customer?.id ?? null,
		responsibleEmployeeId:
			project?.responsibleEmployeeId ??
			project?.responsibleEmployee?.id ??
			null,
		startDate: toDateInput(project?.startDate),
		endDate: toDateInput(project?.endDate),
		description: project?.description ?? '',
		country: address.country ?? '',
		postalCode: address.postalCode ?? '',
		city: address.city ?? '',
		street: address.street ?? '',
		buildingNumber: address.buildingNumber ?? '',
		apartmentNumber: address.apartmentNumber ?? '',
	};
}

export function useProjectForm({
	route,
	navigation,
	employeeId,
	customers,
	employees,
}) {
	const { mode = 'create', project: initialProject = null } =
		route.params ?? {};
	const isEdit = mode === 'edit';
	const projectId = initialProject?.id ?? route.params?.projectId ?? null;

	const [projectData, setProjectData] = useState(initialProject);
	const [loadingProject, setLoadingProject] = useState(isEdit && !!projectId);
	const [submitting, setSubmitting] = useState(false);
	const [values, setValues] = useState(() =>
		buildInitialValues(initialProject),
	);
	const [avatarFile, setAvatarFile] = useState(null);
	const [avatarPreview, setAvatarPreview] = useState(
		initialProject?.avatarUrl
			? resolveMediaUrl(initialProject.avatarUrl)
			: null,
	);

	const setField = useMemo(
		() => (field, value) => {
			setValues((prev) => ({ ...prev, [field]: value }));
		},
		[],
	);

	useEffect(() => {
		navigation.setOptions({ title: isEdit ? 'Edit Project' : 'New Project' });
	}, [isEdit, navigation]);

	useEffect(() => {
		if (!isEdit || !projectId) {
			setLoadingProject(false);
			return;
		}

		setLoadingProject(true);
		fetchProjectByIdAPI(projectId)
			.then((data) => setProjectData(data))
			.catch((e) => Alert.alert('Error', e.message))
			.finally(() => setLoadingProject(false));
	}, [isEdit, projectId]);

	useEffect(() => {
		if (!projectData) return;

		setValues(buildInitialValues(projectData));
		if (!avatarFile) {
			setAvatarPreview(
				projectData.avatarUrl ? resolveMediaUrl(projectData.avatarUrl) : null,
			);
		}
	}, [projectData, avatarFile]);

	useEffect(() => {
		if (!projectData || values.customerId || customers.length === 0) return;
		const nextCustomerId = getIdByName(
			customers,
			projectData.customerName ?? projectData.customer?.companyName,
		);
		if (nextCustomerId) {
			setField('customerId', nextCustomerId);
		}
	}, [customers, projectData, setField, values.customerId]);

	useEffect(() => {
		if (!projectData || values.responsibleEmployeeId || employees.length === 0)
			return;
		const nextEmployeeId = getIdByName(
			employees,
			projectData.responsibleEmployeeName ??
				projectData.responsibleEmployee?.fullName ??
				[
					projectData.responsibleEmployee?.firstName,
					projectData.responsibleEmployee?.lastName,
				]
					.filter(Boolean)
					.join(' '),
		);
		if (nextEmployeeId) {
			setField('responsibleEmployeeId', nextEmployeeId);
		}
	}, [employees, projectData, setField, values.responsibleEmployeeId]);

	const pickAvatar = async () => {
		const { status: perm } =
			await ImagePicker.requestMediaLibraryPermissionsAsync();
		if (perm !== 'granted') {
			Alert.alert('Permission required', 'Access to photos is required.');
			return;
		}
		const result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ['images'],
			allowsEditing: true,
			aspect: [1, 1],
			quality: 0.8,
		});
		if (result.canceled) return;
		const asset = result.assets ? result.assets[0] : result;
		const uri = asset.uri;
		const fileName =
			asset.fileName || uri.split('/').pop() || `project-${Date.now()}.jpg`;
		const type = asset.type
			? asset.type.includes('/')
				? asset.type
				: `image/${asset.type}`
			: 'image/jpeg';
		setAvatarFile({ uri, name: fileName, type });
		setAvatarPreview(uri);
	};

	const removeAvatar = () => {
		setAvatarFile(null);
		setAvatarPreview(null);
		setProjectData((prev) => (prev ? { ...prev, avatarUrl: null } : prev));
	};

	const handleSubmit = async () => {
		const validationError = validateProjectForm(values);
		if (validationError) {
			Alert.alert('Validation', validationError);
			return;
		}

		setSubmitting(true);
		try {
			let avatarUrl =
				projectData?.avatarUrl || initialProject?.avatarUrl || null;
			if (avatarFile) {
				try {
					const uploaded = await uploadFileAPI(avatarFile, 'project');
					avatarUrl =
						uploaded?.url ||
						uploaded?.fileUrl ||
						uploaded?.path ||
						(typeof uploaded === 'string' ? uploaded : avatarUrl);
				} catch (uploadErr) {
					Alert.alert(
						'Upload failed',
						uploadErr?.message || 'Project image upload failed.',
					);
					setSubmitting(false);
					return;
				}
			}

			const payload = mapProjectFormToPayload(values, {
				isEdit,
				employeeId,
				avatarUrl,
			});

			if (isEdit && projectId) {
				await updateProjectAPI(projectId, payload);
			} else {
				await createProjectAPI(payload);
			}
			navigation.goBack();
		} catch (e) {
			Alert.alert('Error', e.message);
		} finally {
			setSubmitting(false);
		}
	};

	return {
		mode,
		isEdit,
		projectId,
		projectData,
		loadingProject,
		submitting,
		values,
		setField,
		avatarFile,
		avatarPreview,
		pickAvatar,
		removeAvatar,
		handleSubmit,
	};
}
