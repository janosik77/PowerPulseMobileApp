import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/customersScreenStyles';

export default function CustomersSearchBar({ value, onChangeText }) {
	return (
		<View style={styles.searchRow}>
			<View style={styles.searchInput}>
				<Ionicons name='search-outline' size={16} color={theme.colors.muted} />
				<TextInput
					style={styles.searchText}
					placeholder='Search company, contact, email...'
					placeholderTextColor={theme.colors.muted}
					value={value}
					onChangeText={onChangeText}
				/>
				{value ? (
					<TouchableOpacity onPress={() => onChangeText('')}>
						<Ionicons
							name='close-circle'
							size={16}
							color={theme.colors.muted}
						/>
					</TouchableOpacity>
				) : null}
			</View>
		</View>
	);
}
