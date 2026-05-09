export function validateCustomerForm(values) {
	if (!values.companyName.trim()) {
		return 'Company name is required.';
	}
	if (!values.contactFirstName.trim()) {
		return 'Contact person: first name is required.';
	}
	if (!values.contactLastName.trim()) {
		return 'Contact person: last name is required.';
	}
	if (!values.contactEmail.trim()) {
		return 'Contact person: email is required.';
	}
	if (!values.contactPhone.trim()) {
		return 'Contact person: phone is required.';
	}
	if (
		!values.addrCountry.trim() ||
		!values.addrPostalCode.trim() ||
		!values.addrCity.trim() ||
		!values.addrStreet.trim() ||
		!values.addrBuilding.trim()
	) {
		return 'Address fields are required (country, postal code, city, street, building number).';
	}

	return null;
}
