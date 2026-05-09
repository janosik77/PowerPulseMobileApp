import { resolveMediaUrl } from '../../../services/api';

export function toISODate(str) {
	if (!str) return null;
	return str.trim().length >= 10 ? str.trim().slice(0, 10) : null;
}

export function prepareImageFileFromAsset(asset) {
	if (!asset?.uri) return null;
	const uri = asset.uri;
	const fileName =
		asset.fileName || uri.split('/').pop() || `avatar-${Date.now()}.jpg`;
	const type = asset.type
		? asset.type.includes('/')
			? asset.type
			: `image/${asset.type}`
		: 'image/jpeg';

	return { uri, name: fileName, type };
}

export function getInitialEmployeeFormValues(initial) {
	const address = initial?.person?.address ?? initial?.address ?? {};

	return {
		firstName: initial?.person?.firstName ?? initial?.firstName ?? '',
		lastName: initial?.person?.lastName ?? initial?.lastName ?? '',
		phone: initial?.person?.phone ?? initial?.phone ?? '',
		email: initial?.person?.email ?? initial?.email ?? '',
		dateOfBirth: initial?.person?.dateOfBirth
			? String(initial.person.dateOfBirth).slice(0, 10)
			: '',
		identifierValue:
			initial?.identifier?.ssn ??
			initial?.identifier?.value ??
			initial?.identifiers?.[0]?.ssn ??
			initial?.identifiers?.[0]?.value ??
			'',
		country: address.country ?? '',
		postalCode: address.postalCode ?? '',
		city: address.city ?? '',
		street: address.street ?? '',
		buildingNumber: address.buildingNumber ?? '',
		apartmentNumber: address.apartmentNumber ?? '',
		login: initial?.user?.login ?? initial?.login ?? '',
		password: '',
		newPassword: '',
		roleId: initial?.user?.roleId ?? initial?.roleId ?? 2,
		isActive: initial?.user?.isActive ?? initial?.isActive ?? true,
		jobTitle: initial?.employment?.jobTitle ?? initial?.jobTitle ?? '',
		department: initial?.employment?.department ?? initial?.department ?? '',
		hireDate: initial?.employment?.hireDate
			? String(initial.employment.hireDate).slice(0, 10)
			: '',
		terminatedAt: initial?.employment?.terminatedAt
			? String(initial.employment.terminatedAt).slice(0, 10)
			: '',
		empStatus: initial?.employment?.status ?? initial?.empStatus ?? 0,
		vacationDaysPerYear: String(
			initial?.employment?.vacationDaysPerYear ??
				initial?.vacationDaysPerYear ??
				26,
		),
		remainingVacationDays: String(
			initial?.employment?.remainingVacationDays ??
				initial?.remainingVacationDays ??
				0,
		),
		hourlyWage: String(
			initial?.employment?.hourlyWage ?? initial?.hourlyWage ?? '',
		),
		accountNumber:
			initial?.employment?.accountNumber ?? initial?.accountNumber ?? '',
	};
}

export function getInitialAvatarPreview(initial) {
	return initial?.person?.avatarUrl
		? resolveMediaUrl(initial.person.avatarUrl)
		: initial?.avatarUrl
			? resolveMediaUrl(initial.avatarUrl)
			: null;
}
