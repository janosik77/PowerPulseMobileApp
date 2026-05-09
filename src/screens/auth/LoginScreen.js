import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import useLoginForm from './hooks/useLoginForm';
import LoginHeader from './components/login/LoginHeader';
import LoginFormCard from './components/login/LoginFormCard';
import styles from './styles/loginScreenStyles';

export default function LoginScreen() {
	const {
		loading,
		error,
		credentials,
		showPassword,
		setShowPassword,
		handleChange,
		handleSubmit,
		handleClearError,
	} = useLoginForm();

	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				contentContainerStyle={styles.scroll}
				keyboardShouldPersistTaps='handled'
				showsVerticalScrollIndicator={false}
			>
				<LoginHeader />
				<LoginFormCard
					error={error}
					onClearError={handleClearError}
					credentials={credentials}
					handleChange={handleChange}
					showPassword={showPassword}
					setShowPassword={setShowPassword}
					handleSubmit={handleSubmit}
					loading={loading}
				/>
			</ScrollView>
		</SafeAreaView>
	);
}
