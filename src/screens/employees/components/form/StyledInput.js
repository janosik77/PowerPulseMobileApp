import React from 'react';
import { TextInput } from 'react-native';
import styles from '../../styles/employeeFormStyles';
import theme from '../../../../theme';

export default function StyledInput(props) {
	return (
		<TextInput
			{...props}
			style={[styles.input, props.style]}
			placeholderTextColor={theme.colors.muted}
			autoCapitalize={props.autoCapitalize ?? 'none'}
		/>
	);
}
