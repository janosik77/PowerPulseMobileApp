export function getLabelById(list, id) {
	return (
		list.find((x) => x.id === id)?.name ??
		list.find((x) => x.value === id)?.label ??
		''
	);
}

export function getIdByName(list, value) {
	if (!value) return null;
	const normalized = String(value).trim().toLowerCase();
	return (
		list.find(
			(item) =>
				String(item.name ?? '')
					.trim()
					.toLowerCase() === normalized,
		)?.id ?? null
	);
}

export function toDateInput(value) {
	return value && typeof value === 'string' ? value.split('T')[0] : '';
}

export function parseAddressFromText(value) {
	if (!value || typeof value !== 'string') {
		return {
			country: '',
			postalCode: '',
			city: '',
			street: '',
			buildingNumber: '',
			apartmentNumber: '',
		};
	}

	const parts = value.split(',').map((x) => x.trim());
	const [streetWithNumber = '', postalCode = '', city = '', country = ''] =
		parts;

	const lineMatch = streetWithNumber.match(/^(.*)\s+([^\s/]+)(?:\/([^\s]+))?$/);
	const street = lineMatch ? lineMatch[1].trim() : streetWithNumber;
	const buildingNumber = lineMatch ? lineMatch[2].trim() : '';
	const apartmentNumber = lineMatch ? (lineMatch[3] ?? '').trim() : '';

	return {
		country,
		postalCode,
		city,
		street,
		buildingNumber,
		apartmentNumber,
	};
}
