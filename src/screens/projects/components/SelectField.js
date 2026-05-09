import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/projectFormStyles';
import Field from './Field';

export default function SelectField({
	label,
	required,
	value,
	placeholder,
	open,
	onToggle,
	options,
	onSelect,
	nestedScrollEnabled = true,
	noneOption,
}) {
	const hasValue = value != null && value !== '';

	return (
		<Field label={label} required={required}>
			<TouchableOpacity
				style={styles.selectBtn}
				onPress={onToggle}
				activeOpacity={0.8}
			>
				<Text
					style={[styles.selectBtnText, !hasValue && styles.selectBtnTextMuted]}
				>
					{hasValue ? value : placeholder}
				</Text>
				<Ionicons
					name={open ? 'chevron-up' : 'chevron-down'}
					size={14}
					style={styles.selectChevron}
				/>
			</TouchableOpacity>

			{open && (
				<ScrollView
					style={styles.pickerList}
					nestedScrollEnabled={nestedScrollEnabled}
				>
					{noneOption ? (
						<TouchableOpacity
							style={[
								styles.pickerItem,
								noneOption.active && styles.pickerItemActive,
							]}
							onPress={noneOption.onPress}
						>
							<Text
								style={[
									styles.pickerItemText,
									noneOption.active && styles.pickerItemTextActive,
								]}
							>
								{noneOption.label}
							</Text>
						</TouchableOpacity>
					) : null}
					{options.map((opt) => (
						<TouchableOpacity
							key={opt.value}
							style={[styles.pickerItem, opt.active && styles.pickerItemActive]}
							onPress={() => onSelect(opt.value)}
						>
							<Text
								style={[
									styles.pickerItemText,
									opt.active && styles.pickerItemTextActive,
								]}
							>
								{opt.label}
							</Text>
						</TouchableOpacity>
					))}
				</ScrollView>
			)}
		</Field>
	);
}
