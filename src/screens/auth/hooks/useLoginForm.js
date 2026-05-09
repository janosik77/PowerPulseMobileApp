import { useState, useCallback } from 'react';
import { Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../../../app/store/auth';

export default function useLoginForm() {
	const dispatch = useDispatch();
	const { loading, error } = useSelector((state) => state.auth);
	const [credentials, setCredentials] = useState({ login: '', password: '' });
	const [showPassword, setShowPassword] = useState(false);

	const handleChange = useCallback((name, value) => {
		setCredentials((prev) => ({ ...prev, [name]: value }));
	}, []);

	const handleSubmit = useCallback(() => {
		if (!credentials.login || !credentials.password) {
			Alert.alert('Error', 'Please enter your login and password.');
			return;
		}
		dispatch(login(credentials));
	}, [credentials, dispatch]);

	const handleClearError = useCallback(() => {
		dispatch(clearError());
	}, [dispatch]);

	return {
		loading,
		error,
		credentials,
		showPassword,
		setShowPassword,
		handleChange,
		handleSubmit,
		handleClearError,
	};
}
