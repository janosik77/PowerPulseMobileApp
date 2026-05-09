import theme from '../../../theme';

export const MODULES = [
	{
		key: 'CustomersList',
		label: 'Customers',
		description: 'Manage customers',
		icon: 'people',
		color: theme.colors.info,
	},
	{
		key: 'EmployeesList',
		label: 'Employees',
		description: 'Manage employees',
		icon: 'person',
		color: theme.colors.success,
	},
	{
		key: 'VehiclesList',
		label: 'Vehicles',
		description: 'Vehicle fleet',
		icon: 'car',
		color: theme.colors.warning,
	},
	{
		key: 'WorkSessionsList',
		label: 'Work Sessions',
		description: 'Session history',
		icon: 'time',
		color: theme.colors.accent,
	},
	{
		key: 'KnowledgeBase',
		label: 'Knowledge Base',
		description: 'Articles & guides',
		icon: 'book',
		color: '#a78bfa',
	},
	{
		key: 'Settings',
		label: 'Settings',
		description: 'App configuration',
		icon: 'settings-outline',
		color: theme.colors.muted,
	},
];
