import { StyleSheet } from 'react-native';
import theme from '../../../theme';

const styles = StyleSheet.create({
	safe: {
		flex: 1,
		backgroundColor: theme.colors.background,
	},
	scroll: {
		flexGrow: 1,
		justifyContent: 'center',
		padding: 24,
	},

	logoWrapper: {
		alignItems: 'center',
		marginBottom: 32,
	},
	logoIcon: {
		width: 72,
		height: 72,
		borderRadius: 36,
		backgroundColor: theme.colors.accent + '22',
		alignItems: 'center',
		justifyContent: 'center',
		marginBottom: 16,
		borderWidth: 1.5,
		borderColor: theme.colors.accent + '55',
	},
	appName: {
		fontSize: 28,
		fontWeight: '800',
		color: theme.colors.text,
		letterSpacing: 0.5,
	},
	appSubtitle: {
		fontSize: 14,
		color: theme.colors.muted,
		marginTop: 6,
	},

	card: {
		backgroundColor: theme.colors.surfaceElevated,
		borderRadius: theme.radius.xl,
		borderWidth: 1,
		borderColor: '#2E4A63',
		padding: 24,
	},

	errorBanner: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
		backgroundColor: theme.colors.dangerBg,
		borderWidth: 1,
		borderColor: theme.colors.danger + '55',
		borderRadius: theme.radius.md,
		padding: 12,
		marginBottom: 16,
	},
	errorText: {
		flex: 1,
		color: theme.colors.danger,
		fontSize: 13,
		lineHeight: 18,
	},

	fieldGroup: {
		marginBottom: 16,
	},
	label: {
		fontSize: 13,
		fontWeight: '600',
		color: theme.colors.textSecondary,
		marginBottom: 8,
		letterSpacing: 0.3,
	},

	inputWrapper: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: theme.colors.background,
		borderWidth: 1.5,
		borderColor: '#2E4A63',
		borderRadius: theme.radius.md,
		paddingHorizontal: 14,
		height: 52,
	},
	inputIcon: {
		marginRight: 10,
	},
	textInput: {
		flex: 1,
		color: '#FFFFFF',
		fontSize: 15,
		paddingVertical: 0,
	},
	textInputPassword: {
		marginRight: 8,
	},
	eyeBtn: {
		padding: 4,
	},

	button: {
		marginTop: 8,
		width: '100%',
	},
});

export default styles;
