import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/knowledgeArticleFormStyles';

export default function PickerField({
	label,
	value,
	open,
	onToggle,
	onClose,
	options,
	onSelect,
}) {
	return (
		<>
			<Text style={styles.sectionLabel}>{label}</Text>
			<TouchableOpacity
				style={styles.selectBtn}
				onPress={onToggle}
				activeOpacity={0.8}
			>
				<Text style={styles.selectBtnText}>{value}</Text>
				<Ionicons
					name={open ? 'chevron-up' : 'chevron-down'}
					size={16}
					color={theme.colors.muted}
				/>
			</TouchableOpacity>
			{open && (
				<View style={styles.pickerList}>
					{options.map((opt) => (
						<TouchableOpacity
							key={String(opt.key ?? opt.value)}
							style={[styles.pickerItem, opt.active && styles.pickerItemActive]}
							onPress={() => {
								onSelect(opt.value);
								onClose?.();
							}}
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
				</View>
			)}
		</>
	);
}
