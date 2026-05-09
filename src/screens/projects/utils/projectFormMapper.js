export function mapProjectFormToPayload(values, options = {}) {
	const { isEdit = false, employeeId, avatarUrl } = options;

	return {
		name: values.name.trim(),
		code: values.code.trim(),
		status: values.status,
		customerId: values.customerId,
		...(values.responsibleEmployeeId
			? { responsibleEmployeeId: values.responsibleEmployeeId }
			: {}),
		...(avatarUrl ? { avatarUrl } : {}),
		...(isEdit ? {} : { createdByEmployeeId: employeeId }),
		address: {
			country: values.country.trim(),
			postalCode: values.postalCode.trim(),
			city: values.city.trim(),
			street: values.street.trim(),
			buildingNumber: values.buildingNumber.trim(),
			...(values.apartmentNumber.trim()
				? { apartmentNumber: values.apartmentNumber.trim() }
				: {}),
			addressType: 1,
		},
		...(values.startDate.trim() ? { startDate: values.startDate.trim() } : {}),
		...(values.endDate.trim() ? { endDate: values.endDate.trim() } : {}),
		...(values.description.trim()
			? { description: values.description.trim() }
			: {}),
	};
}
