import { VEHICLE_STATUS } from '../../../shared/utils/enums';

export const isAdminUser = (user) =>
	user?.role === 'ADMIN' || user?.roleId === 1 || user?.roleName === 'ADMIN';

export const getVehicleName = (vehicle) =>
	[vehicle?.make, vehicle?.model, vehicle?.year ? `(${vehicle.year})` : '']
		.filter(Boolean)
		.join(' ');

export const filterVehicles = (vehicles, search, activeFilter) => {
	const normalizedSearch = search.trim().toLowerCase();

	return vehicles.filter((vehicle) => {
		const matchSearch =
			!normalizedSearch ||
			`${vehicle.make ?? ''} ${vehicle.model ?? ''}`
				.toLowerCase()
				.includes(normalizedSearch) ||
			vehicle.plateNumber?.toLowerCase().includes(normalizedSearch);
		const statusKey = VEHICLE_STATUS[vehicle.status];
		const matchFilter = activeFilter === 'all' || statusKey === activeFilter;
		return matchSearch && matchFilter;
	});
};
