export function validateEmployeeForm(values, isEdit) {
	if (!values.firstName.trim()) return 'First name is required.';
	if (!values.lastName.trim()) return 'Last name is required.';
	if (!values.phone.trim()) return 'Phone number is required.';
	if (!values.email.trim()) return 'Email is required.';
	if (!values.identifierValue.trim() && !isEdit)
		return 'ID / identifier is required.';
	if (!values.country.trim()) return 'Country is required.';
	if (!values.city.trim()) return 'City is required.';
	if (!values.postalCode.trim()) return 'Postal code is required.';
	if (!values.street.trim()) return 'Street is required.';
	if (!values.buildingNumber.trim()) return 'Building number is required.';
	if (!values.login.trim()) return 'Login is required.';
	if (!isEdit && !values.password.trim())
		return 'Password is required when creating an account.';
	if (!values.hireDate.trim()) return 'Hire date is required.';
	if (!values.jobTitle.trim()) return 'Job title is required.';
	if (!values.accountNumber.trim()) return 'Account number is required.';
	return null;
}
