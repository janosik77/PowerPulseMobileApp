import { StyleSheet } from 'react-native';
import theme from '../../../theme';

const { colors, spacing, radius, typography } = theme;

const styles = StyleSheet.create({
	safe: { flex: 1, backgroundColor: colors.background },
	scroll: { flex: 1, backgroundColor: colors.background },
	content: { padding: spacing.md, paddingBottom: spacing.xl },
	center: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: colors.background,
		padding: spacing.lg,
	},

	heroCard: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: spacing.md,
		marginBottom: spacing.md,
	},
	heroAvatarBox: {
		width: 80,
		height: 80,
		borderRadius: radius.lg,
		backgroundColor: colors.surfaceElevated,
		alignItems: 'center',
		justifyContent: 'center',
		borderWidth: 1,
		borderColor: colors.border,
		overflow: 'hidden',
	},
	heroAvatarImg: {
		width: 80,
		height: 80,
		borderRadius: radius.lg,
	},
	heroInfo: { flex: 1 },
	heroEyebrow: {
		...typography.bodySmall,
		color: colors.muted,
		marginBottom: 2,
	},
	heroName: { ...typography.h3, color: colors.text, marginBottom: spacing.xs },

	pill: {
		alignSelf: 'flex-start',
		borderRadius: radius.full,
		borderWidth: 1,
		paddingHorizontal: 8,
		paddingVertical: 2,
	},
	pillText: { ...typography.caption, fontWeight: '600' },

	summaryGrid: {
		gap: spacing.sm,
		marginBottom: spacing.md,
	},
	summaryGridRow: {
		flexDirection: 'row',
		gap: spacing.sm,
	},
	summaryCard: {
		flex: 1,
		backgroundColor: colors.surface,
		borderRadius: radius.md,
		borderWidth: 1,
		borderColor: colors.border,
		padding: spacing.sm,
		alignItems: 'flex-start',
	},
	summaryIcon: { marginBottom: 4 },
	summaryLabel: {
		...typography.caption,
		color: colors.muted,
		marginBottom: 2,
	},
	summaryValue: {
		...typography.label,
		color: colors.text,
		flexShrink: 1,
	},

	sectionCard: { marginBottom: spacing.md },
	sectionTitle: {
		...typography.h4,
		color: colors.text,
		marginBottom: spacing.sm,
	},

	infoItem: {
		paddingVertical: 7,
		borderBottomWidth: 1,
		borderBottomColor: colors.border,
	},
	infoLabel: {
		...typography.caption,
		color: colors.muted,
		marginBottom: 2,
		textTransform: 'uppercase',
		letterSpacing: 0.4,
	},
	infoValue: { ...typography.body, color: colors.text },
	infoLink: { color: colors.accent, textDecorationLine: 'underline' },

	contactHeader: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: spacing.sm,
		marginBottom: spacing.sm,
	},
	initialsBox: {
		width: 56,
		height: 56,
		borderRadius: radius.full,
		backgroundColor: colors.brand,
		alignItems: 'center',
		justifyContent: 'center',
	},
	initialsText: { ...typography.label, color: colors.text, fontWeight: '700' },
	contactAvatarImg: { width: 56, height: 56, borderRadius: radius.full },
	contactName: { ...typography.h4, color: colors.text },

	projectRow: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingVertical: 8,
		borderBottomWidth: 1,
		borderBottomColor: colors.border,
	},
	projectLeft: {
		flex: 1,
		flexDirection: 'row',
		alignItems: 'center',
		gap: spacing.sm,
		marginRight: spacing.sm,
	},
	projectId: { ...typography.caption, color: colors.muted, minWidth: 28 },
	projectName: { ...typography.body, color: colors.text, flex: 1 },

	adminBar: {
		flexDirection: 'row',
		gap: spacing.sm,
		paddingHorizontal: spacing.md,
		paddingVertical: spacing.sm,
		borderTopWidth: 1,
		borderTopColor: colors.border,
		backgroundColor: colors.background,
	},
	adminActionBtn: {
		flex: 1,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: spacing.xs,
		paddingVertical: 12,
		borderRadius: radius.md,
		backgroundColor: colors.accent,
	},
	adminActionBtnDanger: {
		flex: 1,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: spacing.xs,
		paddingVertical: 12,
		borderRadius: radius.md,
		backgroundColor: colors.danger,
	},
	adminActionText: { ...typography.button, color: '#fff' },

	errorText: {
		...typography.body,
		color: colors.danger,
		textAlign: 'center',
		marginVertical: spacing.sm,
	},
	emptyText: { ...typography.body, color: colors.muted },
	retryBtn: {
		marginTop: spacing.sm,
		paddingHorizontal: spacing.lg,
		paddingVertical: spacing.sm,
		backgroundColor: colors.surfaceElevated,
		borderRadius: radius.md,
		borderWidth: 1,
		borderColor: colors.border,
	},
	retryText: { ...typography.button, color: colors.text },
});

export default styles;
