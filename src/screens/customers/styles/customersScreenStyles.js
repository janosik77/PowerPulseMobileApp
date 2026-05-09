import { StyleSheet } from 'react-native';
import theme from '../../../theme';

const styles = StyleSheet.create({
	safe: { flex: 1, backgroundColor: theme.colors.background },
	searchRow: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: theme.spacing.md,
		paddingTop: theme.spacing.sm,
		paddingBottom: theme.spacing.sm,
		gap: theme.spacing.sm,
	},
	searchInput: {
		flex: 1,
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: theme.colors.surface,
		borderRadius: theme.radius.md,
		borderWidth: 1,
		borderColor: theme.colors.border,
		paddingHorizontal: theme.spacing.sm,
		height: 44,
		gap: theme.spacing.sm,
	},
	searchText: { flex: 1, color: theme.colors.text, fontSize: 14 },
	fab: {
		position: 'absolute',
		right: theme.spacing.lg,
		bottom: theme.spacing.lg,
		width: 56,
		height: 56,
		borderRadius: 28,
		backgroundColor: theme.colors.accent,
		alignItems: 'center',
		justifyContent: 'center',
		elevation: 6,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 3 },
		shadowOpacity: 0.3,
		shadowRadius: 6,
	},
	list: {
		paddingHorizontal: theme.spacing.md,
		paddingBottom: theme.spacing.xxl,
	},
	center: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		gap: theme.spacing.sm,
		padding: theme.spacing.xl,
	},
	errorText: {
		...theme.typography.body,
		color: theme.colors.danger,
		textAlign: 'center',
	},
	emptyText: { ...theme.typography.body, color: theme.colors.muted },
	retryBtn: {
		marginTop: theme.spacing.sm,
		paddingHorizontal: 20,
		paddingVertical: 8,
		borderRadius: theme.radius.md,
		backgroundColor: theme.colors.surface,
		borderWidth: 1,
		borderColor: theme.colors.border,
	},
	retryText: { color: theme.colors.text, fontSize: 13 },
});

export default styles;
