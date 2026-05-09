import React from 'react';
import Badge from './Badge';
import theme from '../../theme';

const STATUS_CONFIG = {
	// Numeric statuses from web-app
	0: {
		label: 'Active',
		color: theme.colors.success,
		bg: theme.colors.successBg,
	},
	1: { label: 'Closed', color: theme.colors.info, bg: theme.colors.infoBg },
	2: { label: 'Canceled', color: theme.colors.muted, bg: theme.colors.border },

	// String statuses
	active: {
		label: 'Active',
		color: theme.colors.success,
		bg: theme.colors.successBg,
	},
	inactive: {
		label: 'Inactive',
		color: theme.colors.muted,
		bg: theme.colors.border,
	},
	running: {
		label: 'Running',
		color: theme.colors.success,
		bg: theme.colors.successBg,
	},
	completed: {
		label: 'Completed',
		color: theme.colors.info,
		bg: theme.colors.infoBg,
	},
	'at-risk': {
		label: 'At Risk',
		color: theme.colors.warning,
		bg: theme.colors.warningBg,
	},
	planning: {
		label: 'Planning',
		color: theme.colors.info,
		bg: theme.colors.infoBg,
	},
	closed: {
		label: 'Closed',
		color: theme.colors.muted,
		bg: theme.colors.border,
	},
	available: {
		label: 'Available',
		color: theme.colors.success,
		bg: theme.colors.successBg,
	},
	assigned: {
		label: 'Assigned',
		color: theme.colors.warning,
		bg: theme.colors.warningBg,
	},
	unavailable: {
		label: 'Unavailable',
		color: theme.colors.danger,
		bg: theme.colors.dangerBg,
	},
	published: {
		label: 'Published',
		color: theme.colors.success,
		bg: theme.colors.successBg,
	},
	draft: { label: 'Draft', color: theme.colors.muted, bg: theme.colors.border },
};

export default function StatusBadge({ status, style }) {
	const key = typeof status === 'string' ? status.toLowerCase() : status;
	const config = STATUS_CONFIG[key] || {
		label: String(status ?? '—'),
		color: theme.colors.muted,
		bg: theme.colors.border,
	};
	return (
		<Badge
			label={config.label}
			color={config.color}
			bgColor={config.bg}
			style={style}
		/>
	);
}
