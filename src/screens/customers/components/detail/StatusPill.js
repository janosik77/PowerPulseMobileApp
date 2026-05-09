import React from 'react';
import { View, Text } from 'react-native';
import theme from '../../../../theme';
import styles from '../../styles/customerDetailStyles';

export default function StatusPill({
	statusNum,
	statusMap,
	labelMap,
	colorMap,
}) {
	const key = statusMap[statusNum] ?? 'UNKNOWN';
	const label = labelMap[key] ?? key;
	const { color, bg } = colorMap[key] ?? {
		color: theme.colors.muted,
		bg: theme.colors.border,
	};

	return (
		<View style={[styles.pill, { backgroundColor: bg, borderColor: color }]}>
			<Text style={[styles.pillText, { color }]}>{label}</Text>
		</View>
	);
}
