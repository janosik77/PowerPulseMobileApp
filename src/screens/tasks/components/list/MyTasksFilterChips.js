import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../../styles/myTasksStyles';

export default function MyTasksFilterChips({
	filters,
	activeFilter,
	onFilterChange,
}) {
	return (
		<View style={styles.filtersRow}>
			{filters.map((filter) => (
				<TouchableOpacity
					key={filter.key}
					style={[
						styles.filterChip,
						activeFilter === filter.key && styles.filterChipActive,
					]}
					onPress={() => onFilterChange(filter.key)}
					activeOpacity={0.75}
				>
					<Text
						style={[
							styles.filterChipText,
							activeFilter === filter.key && styles.filterChipTextActive,
						]}
					>
						{filter.label}
					</Text>
				</TouchableOpacity>
			))}
		</View>
	);
}
