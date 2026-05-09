export const mapVehicleFormToPayload = (values, options = {}) => {
	const {
		photoUrl = null,
		hasActiveAssignment = false,
		initialStatus = 0,
	} = options;

	return {
		plateNumber: values.plateNumber.trim().toUpperCase(),
		vin: values.vin.trim() || null,
		make: values.make.trim(),
		model: values.model.trim(),
		year: values.year.trim() ? parseInt(values.year, 10) : null,
		caption: values.caption.trim() || null,
		currentMileage: values.currentMileage.trim()
			? parseFloat(values.currentMileage)
			: null,
		lastServiceAt: values.lastServiceAt.trim()
			? values.lastServiceAt.trim()
			: null,
		lastServiceMileage: values.lastServiceMileage.trim()
			? parseFloat(values.lastServiceMileage)
			: null,
		status: hasActiveAssignment ? initialStatus : values.status,
		...(photoUrl ? { url: photoUrl } : {}),
	};
};
