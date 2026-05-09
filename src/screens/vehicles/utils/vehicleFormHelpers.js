import { resolveMediaUrl } from '../../../services/api';

export const getInitialVehicleFormValues = (vehicle) => ({
	plateNumber: vehicle?.plateNumber ?? '',
	vin: vehicle?.vin ?? '',
	make: vehicle?.make ?? '',
	model: vehicle?.model ?? '',
	year: vehicle?.year != null ? String(vehicle.year) : '',
	caption: vehicle?.caption ?? '',
	currentMileage:
		vehicle?.currentMileage != null ? String(vehicle.currentMileage) : '',
	lastServiceAt: vehicle?.lastServiceAt
		? String(vehicle.lastServiceAt).slice(0, 10)
		: '',
	lastServiceMileage:
		vehicle?.lastServiceMileage != null
			? String(vehicle.lastServiceMileage)
			: '',
	status: vehicle?.status ?? 0,
});

export const hasActiveVehicleAssignment = (vehicle) =>
	vehicle?.status === 1 ||
	(vehicle?.assignments ?? []).some((assignment) => !assignment.returnedAt);

export const prepareImageFileFromAsset = (asset) => {
	if (!asset?.uri) return null;

	const uri = asset.uri;
	const fileName =
		asset.fileName ||
		asset.filename ||
		uri.split('/').pop() ||
		`vehicle-${Date.now()}.jpg`;
	const type = asset.type
		? asset.type.includes('/')
			? asset.type
			: `image/${asset.type}`
		: 'image/jpeg';

	return { uri, name: fileName, type };
};

export const getPhotoPreviewFromVehicle = (vehicle) =>
	vehicle?.url ? resolveMediaUrl(vehicle.url) : null;
