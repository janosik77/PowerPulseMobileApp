import React from 'react';
import { View } from 'react-native';
import Button from '../../../../shared/components/Button';
import styles from '../../styles/loginScreenStyles';
import LoginErrorBanner from './LoginErrorBanner';
import LoginInputField from './LoginInputField';

export default function LoginFormCard({
	error,
	onClearError,
	credentials,
	handleChange,
	showPassword,
	setShowPassword,
	handleSubmit,
	loading,
}) {
	return (
		<View style={styles.card}>
			<LoginErrorBanner error={error} onPress={onClearError} />

			<LoginInputField
				label='Login'
				icon='person-outline'
				value={credentials.login}
				onChangeText={(text) => handleChange('login', text)}
				placeholder='Enter your login'
				autoCorrect={false}
			/>

			<LoginInputField
				label='Password'
				icon='lock-closed-outline'
				value={credentials.password}
				onChangeText={(text) => handleChange('password', text)}
				placeholder='Enter your password'
				secureTextEntry={!showPassword}
				showPassword={showPassword}
				onTogglePassword={() => setShowPassword(!showPassword)}
				autoCorrect={false}
			/>

			<Button
				title='Sign In'
				onPress={handleSubmit}
				loading={loading}
				style={styles.button}
			/>
		</View>
	);
}
