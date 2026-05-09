import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../../styles/vehicleFormStyles';
import { VEHICLE_STATUSES } from '../../constants/vehicleStatusOptions';

export default function StatusPicker({ value, onChange, disabled }) {
	return (
		<View style={styles.segment}>
			{VEHICLE_STATUSES.map((option) => (
				<TouchableOpacity
					key={option.value}
					style={[
						styles.segBtn,
						value === option.value && styles.segBtnActive,
						disabled && styles.segBtnDisabled,
					]}
					onPress={() => !disabled && onChange(option.value)}
					activeOpacity={disabled ? 1 : 0.8}
				>
					<Text
						style={[
							styles.segText,
							value === option.value && styles.segTextActive,
							disabled && styles.segTextDisabled,
						]}
					>
						{option.label}
					</Text>
				</TouchableOpacity>
			))}
		</View>
	);
}
