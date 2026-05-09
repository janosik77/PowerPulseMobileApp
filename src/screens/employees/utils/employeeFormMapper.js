import { toISODate } from './employeeFormHelpers';

export function mapEmployeeFormToPayload(values, options) {
	const { isEdit, avatarUrl } = options;

	return {
		person: {
			firstName: values.firstName.trim(),
			lastName: values.lastName.trim(),
			phone: values.phone.trim(),
			email: values.email.trim(),
			dateOfBirth: toISODate(values.dateOfBirth),
			...(avatarUrl ? { avatarUrl } : {}),
			address: {
				addressType: 1,
				country: values.country.trim(),
				postalCode: values.postalCode.trim(),
				city: values.city.trim(),
				street: values.street.trim(),
				buildingNumber: values.buildingNumber.trim(),
				apartmentNumber: values.apartmentNumber.trim() || null,
			},
		},
		user: {
			login: values.login.trim(),
			email: values.email.trim(),
			roleId: values.roleId,
			isActive: values.isActive,
			...(isEdit
				? values.newPassword.trim()
					? { newPassword: values.newPassword.trim() }
					: {}
				: { password: values.password.trim() }),
		},
		employment: {
			jobTitle: values.jobTitle.trim(),
			department: values.department.trim() || null,
			hireDate: toISODate(values.hireDate),
			terminatedAt: toISODate(values.terminatedAt) ?? null,
			status: values.empStatus,
			vacationDaysPerYear: parseInt(values.vacationDaysPerYear, 10) || 26,
			remainingVacationDays: parseInt(values.remainingVacationDays, 10) || 0,
			hourlyWage: values.hourlyWage.trim()
				? parseFloat(values.hourlyWage)
				: null,
			currency: 'PLN',
			accountNumber: values.accountNumber.trim(),
		},
		identifier: values.identifierValue.trim()
			? { value: values.identifierValue.trim() }
			: undefined,
	};
}
