import theme from '../../../theme';
import {
	VEHICLE_STATUS,
	VEHICLE_STATUS_LABELS,
	VEHICLE_STATUS_COLORS,
	ISSUE_STATUS,
	ISSUE_STATUS_LABELS,
	ISSUE_STATUS_COLORS,
	getEnumLabel,
	getEnumColor,
} from '../../../shared/utils/enums';

export const isAdminUser = (user) =>
	user?.role === 'ADMIN' || user?.roleId === 1 || user?.roleName === 'ADMIN';

export const getVehicleTitle = (vehicle) =>
	[vehicle?.make, vehicle?.model].filter(Boolean).join(' ') ||
	vehicle?.plateNumber ||
	'Vehicle';

export const getVehicleAssignments = (vehicle) =>
	vehicle?.assignments ?? vehicle?.assignmens ?? [];

export const getVehicleIssues = (vehicle) => vehicle?.issues ?? [];

export const getVehicleStatusMeta = (vehicle) => {
	const label = getEnumLabel(
		vehicle?.status,
		VEHICLE_STATUS,
		VEHICLE_STATUS_LABELS,
	);
	const { color, bg } = getEnumColor(
		vehicle?.status,
		VEHICLE_STATUS,
		VEHICLE_STATUS_COLORS,
	);

	return { label, color, bg };
};

export const getIssueStatusMeta = (issue) => {
	const statusKey = ISSUE_STATUS[issue?.status];
	const label = ISSUE_STATUS_LABELS[statusKey] ?? String(issue?.status);
	const { color, bg } = ISSUE_STATUS_COLORS[statusKey] ?? {
		color: theme.colors.muted,
		bg: theme.colors.border,
	};

	return { label, color, bg };
};

export const formatDate = (dateValue) =>
	dateValue ? new Date(dateValue).toLocaleDateString('en-GB') : '—';

export const formatMileage = (mileage) =>
	mileage != null ? `${Number(mileage).toLocaleString('en-US')} km` : null;
