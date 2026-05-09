export function validateProjectForm(values) {
	if (!values.name.trim()) {
		return 'Project name is required.';
	}
	if (!values.code.trim()) {
		return 'Project code is required.';
	}
	if (!values.customerId) {
		return 'Customer is required.';
	}
	if (
		!values.country.trim() ||
		!values.postalCode.trim() ||
		!values.city.trim() ||
		!values.street.trim() ||
		!values.buildingNumber.trim()
	) {
		return 'Project address is required (country, postal code, city, street, building number).';
	}

	return null;
}
