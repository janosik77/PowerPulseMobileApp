import React from 'react';
import Badge from './Badge';
import theme from '../../theme';

const PRIORITY_CONFIG = {
	0: {
		label: 'Niski',
		color: theme.colors.priorityLow,
		bg: theme.colors.infoBg,
	},
	1: {
		label: 'Średni',
		color: theme.colors.priorityMedium,
		bg: theme.colors.warningBg,
	},
	2: {
		label: 'Wysoki',
		color: theme.colors.priorityHigh,
		bg: theme.colors.dangerBg,
	},
	low: {
		label: 'Niski',
		color: theme.colors.priorityLow,
		bg: theme.colors.infoBg,
	},
	medium: {
		label: 'Średni',
		color: theme.colors.priorityMedium,
		bg: theme.colors.warningBg,
	},
	high: {
		label: 'Wysoki',
		color: theme.colors.priorityHigh,
		bg: theme.colors.dangerBg,
	},
};

export default function PriorityBadge({ priority, style }) {
	const key = typeof priority === 'string' ? priority.toLowerCase() : priority;
	const config = PRIORITY_CONFIG[key] || {
		label: String(priority ?? '—'),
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
