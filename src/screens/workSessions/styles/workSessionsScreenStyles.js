import { StyleSheet } from 'react-native';
import theme from '../../../theme';

const styles = StyleSheet.create({
	safe: { flex: 1, backgroundColor: theme.colors.background },
	list: {
		paddingHorizontal: theme.spacing.md,
		paddingTop: theme.spacing.sm,
		paddingBottom: theme.spacing.xxl,
	},
	card: {
		backgroundColor: theme.colors.surface,
		borderRadius: theme.radius.md,
		borderWidth: 1,
		borderColor: theme.colors.border,
		padding: theme.spacing.md,
		marginBottom: theme.spacing.sm,
	},
	cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
	projectName: {
		...theme.typography.h4,
		color: theme.colors.text,
		flex: 1,
		marginRight: 8,
	},
	statusBadge: {
		borderRadius: theme.radius.full,
		paddingHorizontal: 8,
		paddingVertical: 3,
	},
	statusText: { fontSize: 11, fontWeight: '600', textTransform: 'uppercase' },
	metaRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 3 },
	metaText: { ...theme.typography.bodySmall, color: theme.colors.muted },
	center: {
		alignItems: 'center',
		paddingVertical: theme.spacing.xxl,
		gap: theme.spacing.sm,
	},
	loadingText: { ...theme.typography.body, color: theme.colors.muted },
	emptyText: { ...theme.typography.body, color: theme.colors.muted },
	errorText: {
		...theme.typography.body,
		color: theme.colors.danger,
		textAlign: 'center',
	},
	retryBtn: {
		paddingHorizontal: theme.spacing.lg,
		paddingVertical: theme.spacing.sm,
		backgroundColor: theme.colors.accent,
		borderRadius: theme.radius.md,
	},
	retryText: { color: '#fff', fontWeight: '600' },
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
});

export default styles;
