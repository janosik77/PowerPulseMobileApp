import React from 'react';
import { TextInput } from 'react-native';
import styles from '../../styles/vehicleFormStyles';

export default function StyledInput({ style, autoCapitalize, ...props }) {
	return (
		<TextInput
			{...props}
			style={[styles.input, style]}
			placeholderTextColor={props.placeholderTextColor ?? '#8b93a7'}
			autoCapitalize={autoCapitalize ?? 'characters'}
		/>
	);
}
