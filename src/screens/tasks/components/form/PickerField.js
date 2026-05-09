import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import FormField from './FormField';
import styles from '../../styles/taskFormStyles';

export default function PickerField({
	label,
	value,
	open,
	onToggle,
	options,
	onSelect,
	placeholderMuted = false,
	scrollable = false,
	maxHeight = 200,
}) {
	return (
		<FormField label={label}>
			<TouchableOpacity
				style={styles.selectBtn}
				onPress={onToggle}
				activeOpacity={0.8}
			>
				<Text
					style={[
						styles.selectBtnText,
						placeholderMuted && { color: theme.colors.muted },
					]}
				>
					{value}
				</Text>
				<Ionicons
					name={open ? 'chevron-up' : 'chevron-down'}
					size={14}
					color={theme.colors.muted}
				/>
			</TouchableOpacity>
			{open && (
				<>
					{scrollable ? (
						<ScrollView
							style={[styles.pickerListScroll, { maxHeight }]}
							nestedScrollEnabled
						>
							{options.map((option) => (
								<TouchableOpacity
									key={String(option.key ?? option.value)}
									style={[
										styles.pickerItem,
										option.active && styles.pickerItemActive,
									]}
									onPress={() => onSelect(option.value)}
								>
									<Text
										style={[
											styles.pickerItemText,
											option.active && styles.pickerItemTextActive,
										]}
									>
										{option.label}
									</Text>
								</TouchableOpacity>
							))}
						</ScrollView>
					) : (
						<View style={styles.pickerList}>
							{options.map((option) => (
								<TouchableOpacity
									key={String(option.key ?? option.value)}
									style={[
										styles.pickerItem,
										option.active && styles.pickerItemActive,
									]}
									onPress={() => onSelect(option.value)}
								>
									<Text
										style={[
											styles.pickerItemText,
											option.active && styles.pickerItemTextActive,
										]}
									>
										{option.label}
									</Text>
								</TouchableOpacity>
							))}
						</View>
					)}
				</>
			)}
		</FormField>
	);
}
