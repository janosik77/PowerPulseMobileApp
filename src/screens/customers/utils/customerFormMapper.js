export function mapCustomerFormToPayload(values, options = {}) {
	const {
		companyAvatarUrl,
		contactAvatarUrl,
		companyAvatarTouched,
		contactAvatarTouched,
	} = options;

	return {
		companyName: values.companyName.trim(),
		taxId: values.taxId.trim(),
		status: values.status,
		phoneNumber: values.phoneNumber.trim() || undefined,
		...(companyAvatarTouched
			? { avatarUrl: companyAvatarUrl || null }
			: companyAvatarUrl
				? { avatarUrl: companyAvatarUrl }
				: {}),
		address: {
			country: values.addrCountry.trim(),
			postalCode: values.addrPostalCode.trim(),
			city: values.addrCity.trim(),
			street: values.addrStreet.trim(),
			buildingNumber: values.addrBuilding.trim(),
			...(values.addrApartment.trim()
				? { apartmentNumber: values.addrApartment.trim() }
				: {}),
			addressType: 1,
		},
		contactPerson: {
			firstName: values.contactFirstName.trim(),
			lastName: values.contactLastName.trim(),
			email: values.contactEmail.trim(),
			phone: values.contactPhone.trim(),
			...(contactAvatarTouched
				? { avatarUrl: contactAvatarUrl || null }
				: contactAvatarUrl
					? { avatarUrl: contactAvatarUrl }
					: {}),
			...(values.showContactAddr && values.cAddrCity.trim()
				? {
						address: {
							country: values.cAddrCountry.trim() || undefined,
							postalCode: values.cAddrPostalCode.trim() || undefined,
							city: values.cAddrCity.trim(),
							street: values.cAddrStreet.trim() || undefined,
							buildingNumber: values.cAddrBuilding.trim() || undefined,
							...(values.cAddrApartment.trim()
								? { apartmentNumber: values.cAddrApartment.trim() }
								: {}),
							addressType: 2,
						},
					}
				: {}),
		},
	};
}
