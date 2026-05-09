import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/customerFormStyles';

export default function StatusSelect({
	status,
	showStatusPicker,
	onToggle,
	onSelect,
	options,
}) {
	return (
		<>
			<Text style={styles.label}>Status</Text>
			<TouchableOpacity
				style={styles.selectBtn}
				onPress={onToggle}
				activeOpacity={0.8}
			>
				<Text style={styles.selectBtnText}>
					{options.find((s) => s.value === status)?.label ?? String(status)}
				</Text>
				<Ionicons
					name={showStatusPicker ? 'chevron-up' : 'chevron-down'}
					size={14}
					color={theme.colors.muted}
				/>
			</TouchableOpacity>
			{showStatusPicker && (
				<View style={styles.pickerList}>
					{options.map((s) => (
						<TouchableOpacity
							key={s.value}
							style={[
								styles.pickerItem,
								status === s.value && styles.pickerItemActive,
							]}
							onPress={() => onSelect(s.value)}
						>
							<Text
								style={[
									styles.pickerItemText,
									status === s.value && styles.pickerItemTextActive,
								]}
							>
								{s.label}
							</Text>
						</TouchableOpacity>
					))}
				</View>
			)}
		</>
	);
}
