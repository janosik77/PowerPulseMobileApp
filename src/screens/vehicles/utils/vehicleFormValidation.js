export const validateVehicleForm = (values) => {
	if (!values.plateNumber.trim()) return 'Plate number is required.';
	if (!values.make.trim()) return 'Make is required.';
	if (!values.model.trim()) return 'Model is required.';
	return null;
};
