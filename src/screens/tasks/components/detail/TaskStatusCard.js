import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
	PROJECT_TASK_STATUS,
	PROJECT_TASK_STATUS_COLORS,
	PROJECT_TASK_STATUS_LABELS,
} from '../../../../shared/utils/enums';
import styles from '../../styles/taskDetailStyles';

export default function TaskStatusCard({
	task,
	status,
	saving,
	dropdownOpen,
	setDropdownOpen,
	onStatusSelect,
}) {
	return (
		<View style={styles.card}>
			<Text style={styles.sectionLabel}>Change status</Text>
			<TouchableOpacity
				style={styles.selectBtn}
				onPress={() => setDropdownOpen((v) => !v)}
				disabled={saving}
				activeOpacity={0.75}
			>
				<Text style={[styles.selectBtnText, { color: status.color }]}>
					{saving ? 'Saving…' : status.label}
				</Text>
				<Ionicons
					name={dropdownOpen ? 'chevron-up' : 'chevron-down'}
					size={14}
					color={status.color}
					style={styles.selectChevron}
				/>
			</TouchableOpacity>

			{dropdownOpen && (
				<View style={styles.dropdown}>
					{Object.entries(PROJECT_TASK_STATUS).map(([numStr, key]) => {
						const num = Number(numStr);
						const label = PROJECT_TASK_STATUS_LABELS[key] ?? key;
						const isActive = num === task.status;
						const { color } = PROJECT_TASK_STATUS_COLORS[key] ?? {};

						return (
							<TouchableOpacity
								key={num}
								style={[
									styles.dropdownItem,
									isActive && styles.dropdownItemActive,
								]}
								onPress={() => onStatusSelect(num)}
								activeOpacity={0.7}
							>
								<Text style={[styles.dropdownItemText, { color }]}>
									{label}
								</Text>
								{isActive && (
									<Ionicons
										name='checkmark'
										size={14}
										color={color}
										style={styles.dropdownItemCheckmark}
									/>
								)}
							</TouchableOpacity>
						);
					})}
				</View>
			)}
		</View>
	);
}
