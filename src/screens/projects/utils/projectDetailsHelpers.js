export function formatAddress(address) {
	if (!address) return null;
	if (typeof address === 'string') return address;
	const parts = [
		`${address.street || ''} ${address.buildingNumber || ''}${address.apartmentNumber ? ` / ${address.apartmentNumber}` : ''}`.trim(),
		`${address.postalCode || ''} ${address.city || ''}`.trim(),
		address.country || '',
	].filter(Boolean);
	return parts.join(', ') || null;
}

export function isAdmin(user) {
	return (
		user?.roleId === 1 ||
		user?.role?.toUpperCase() === 'ADMIN' ||
		user?.roleName?.toUpperCase() === 'ADMIN'
	);
}

export function getUserEmployeeId(user) {
	return user?.employeeId ?? user?.id ?? user?.userId;
}
