import { StyleSheet } from 'react-native';
import theme from '../../../theme';

const styles = StyleSheet.create({
	safe: { flex: 1, backgroundColor: theme.colors.background },
	scroll: { padding: theme.spacing.md, paddingBottom: theme.spacing.xxl },
	center: { flex: 1, alignItems: 'center', justifyContent: 'center' },

	sectionTitle: {
		color: theme.colors.text,
		fontSize: 20,
		fontWeight: '700',
		marginBottom: theme.spacing.lg,
	},

	label: {
		color: theme.colors.textSecondary,
		fontSize: 13,
		fontWeight: '600',
		marginBottom: 6,
		marginTop: theme.spacing.md,
	},

	input: {
		backgroundColor: theme.colors.surface,
		borderWidth: 1,
		borderColor: theme.colors.border,
		borderRadius: theme.radius.md,
		color: theme.colors.text,
		fontSize: 15,
		paddingHorizontal: theme.spacing.md,
		paddingVertical: 12,
	},

	textarea: {
		minHeight: 90,
		paddingTop: 12,
	},

	selectRow: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		backgroundColor: theme.colors.surface,
		borderWidth: 1,
		borderColor: theme.colors.border,
		borderRadius: theme.radius.md,
		paddingHorizontal: theme.spacing.md,
		paddingVertical: 14,
	},
	selectValue: { color: theme.colors.text, fontSize: 15 },
	selectPlaceholder: { color: theme.colors.muted, fontSize: 15 },

	errorText: {
		color: theme.colors.danger,
		fontSize: 13,
		marginTop: theme.spacing.md,
		textAlign: 'center',
	},

	actions: {
		flexDirection: 'row',
		gap: 12,
		marginTop: theme.spacing.xl,
	},
	cancelBtn: {
		flex: 1,
		paddingVertical: 14,
		borderRadius: theme.radius.md,
		borderWidth: 1,
		borderColor: theme.colors.border,
		alignItems: 'center',
	},
	cancelBtnText: {
		color: theme.colors.textSecondary,
		fontSize: 15,
		fontWeight: '600',
	},
	saveBtn: {
		flex: 2,
		paddingVertical: 14,
		borderRadius: theme.radius.md,
		backgroundColor: theme.colors.accent,
		alignItems: 'center',
	},
	saveBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },

	modalOverlay: {
		flex: 1,
		backgroundColor: 'rgba(0,0,0,0.6)',
		justifyContent: 'flex-end',
	},
	modalSheet: {
		backgroundColor: theme.colors.surfaceElevated,
		borderTopLeftRadius: theme.radius.xl,
		borderTopRightRadius: theme.radius.xl,
		maxHeight: '70%',
		paddingBottom: 24,
	},
	modalHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		padding: theme.spacing.md,
		borderBottomWidth: 1,
		borderBottomColor: theme.colors.border,
	},
	modalTitle: { color: theme.colors.text, fontSize: 16, fontWeight: '700' },
	modalSearch: {
		margin: theme.spacing.md,
		backgroundColor: theme.colors.surface,
		borderWidth: 1,
		borderColor: theme.colors.border,
		borderRadius: theme.radius.md,
		color: theme.colors.text,
		paddingHorizontal: theme.spacing.md,
		paddingVertical: 10,
		fontSize: 14,
	},
	modalItem: {
		paddingHorizontal: theme.spacing.md,
		paddingVertical: 14,
		borderBottomWidth: 1,
		borderBottomColor: theme.colors.border,
	},
	modalItemText: { color: theme.colors.text, fontSize: 15 },
	emptyText: {
		color: theme.colors.muted,
		textAlign: 'center',
		padding: theme.spacing.lg,
	},
});

export default styles;
