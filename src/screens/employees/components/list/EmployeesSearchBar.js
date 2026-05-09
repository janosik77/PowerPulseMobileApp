import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/employeesScreenStyles';

export default function EmployeesSearchBar({ value, onChangeText, onClear }) {
	return (
		<View style={styles.searchRow}>
			<View style={styles.searchWrap}>
				<Ionicons name='search-outline' size={16} color={theme.colors.muted} />
				<TextInput
					style={styles.searchInput}
					placeholder='Search employees...'
					placeholderTextColor={theme.colors.muted}
					value={value}
					onChangeText={onChangeText}
				/>
				{value.length > 0 && (
					<TouchableOpacity onPress={onClear}>
						<Ionicons
							name='close-circle'
							size={16}
							color={theme.colors.muted}
						/>
					</TouchableOpacity>
				)}
			</View>
		</View>
	);
}
