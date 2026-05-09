import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/loginScreenStyles';

export default function LoginInputField({
	label,
	icon,
	value,
	onChangeText,
	placeholder,
	secureTextEntry,
	showPassword,
	onTogglePassword,
	autoCorrect,
}) {
	return (
		<View style={styles.fieldGroup}>
			<Text style={styles.label}>{label}</Text>
			<View style={styles.inputWrapper}>
				<Ionicons
					name={icon}
					size={18}
					color={theme.colors.muted}
					style={styles.inputIcon}
				/>
				<TextInput
					style={[
						styles.textInput,
						onTogglePassword ? styles.textInputPassword : null,
					]}
					placeholder={placeholder}
					placeholderTextColor={theme.colors.muted}
					value={value}
					onChangeText={onChangeText}
					autoCapitalize='none'
					autoCorrect={autoCorrect}
					secureTextEntry={secureTextEntry}
					color='#FFFFFF'
				/>
				{onTogglePassword ? (
					<TouchableOpacity
						style={styles.eyeBtn}
						onPress={onTogglePassword}
						hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
					>
						<Ionicons
							name={showPassword ? 'eye-off-outline' : 'eye-outline'}
							size={18}
							color={theme.colors.muted}
						/>
					</TouchableOpacity>
				) : null}
			</View>
		</View>
	);
}
