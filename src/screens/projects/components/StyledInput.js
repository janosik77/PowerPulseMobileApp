import React from 'react';
import { TextInput } from 'react-native';
import styles from '../styles/projectFormStyles';

export default function StyledInput(props) {
	return (
		<TextInput
			{...props}
			style={[styles.input, props.style]}
			placeholderTextColor={styles.selectBtnTextMuted.color}
			autoCapitalize={props.autoCapitalize ?? 'none'}
		/>
	);
}

export const styledInputStyles = { input: styles.input };
