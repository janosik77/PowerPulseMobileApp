import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import styles from '../../styles/employeeFormStyles';

export default function SegmentPicker({ options, value, onChange }) {
	return (
		<View style={styles.segment}>
			{options.map((opt) => (
				<TouchableOpacity
					key={String(opt.value)}
					style={[styles.segBtn, value === opt.value && styles.segBtnActive]}
					onPress={() => onChange(opt.value)}
					activeOpacity={0.8}
				>
					<Text
						style={[
							styles.segText,
							value === opt.value && styles.segTextActive,
						]}
					>
						{opt.label}
					</Text>
				</TouchableOpacity>
			))}
		</View>
	);
}
