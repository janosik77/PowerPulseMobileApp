import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/knowledgeBaseStyles';

export default function KnowledgeFilterChips({
	options,
	activeFilter,
	onFilterChange,
}) {
	return (
		<View style={styles.filtersRow}>
			{options.map((opt) => {
				const active = activeFilter === opt.key;
				return (
					<TouchableOpacity
						key={opt.key}
						style={[styles.chip, active && styles.chipActive]}
						onPress={() => onFilterChange(opt.key)}
						activeOpacity={0.7}
					>
						{opt.key === 'favorites' && (
							<Ionicons
								name={active ? 'heart' : 'heart-outline'}
								size={13}
								color={active ? theme.colors.accent : theme.colors.muted}
								style={{ marginRight: 4 }}
							/>
						)}
						<Text style={[styles.chipText, active && styles.chipTextActive]}>
							{opt.label}
						</Text>
					</TouchableOpacity>
				);
			})}
		</View>
	);
}
