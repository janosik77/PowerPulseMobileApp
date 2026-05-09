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
		gap: spacing.sm,
	},

	heroCard: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: spacing.md,
		marginBottom: spacing.md,
	},
	heroAvatarBox: {
		width: 64,
		height: 64,
		borderRadius: radius.full,
		backgroundColor: colors.brand,
		alignItems: 'center',
		justifyContent: 'center',
		overflow: 'hidden',
		flexShrink: 0,
	},
	heroAvatarImg: { width: 64, height: 64, borderRadius: radius.full },
	heroInitials: { color: '#fff', fontSize: 22, fontWeight: '700' },
	heroInfo: { flex: 1 },
	heroEyebrow: { ...typography.caption, color: colors.muted, marginBottom: 2 },
	heroName: { ...typography.h3, color: colors.text },
	heroSubtitle: {
		...typography.bodySmall,
		color: colors.textSecondary,
		marginTop: 2,
		marginBottom: spacing.xs,
	},

	pill: {
		alignSelf: 'flex-start',
		borderRadius: radius.full,
		borderWidth: 1,
		paddingHorizontal: 8,
		paddingVertical: 2,
		marginTop: spacing.xs,
	},
	pillText: { ...typography.caption, fontWeight: '600' },

	summaryGrid: { gap: spacing.sm, marginBottom: spacing.md },
	summaryGridRow: { flexDirection: 'row', gap: spacing.sm },
	summaryCard: {
		flex: 1,
		backgroundColor: colors.surface,
		borderRadius: radius.md,
		borderWidth: 1,
		borderColor: colors.border,
		padding: spacing.sm,
	},
	summaryIcon: { marginBottom: 4 },
	summaryLabel: { ...typography.caption, color: colors.muted, marginBottom: 2 },
	summaryValue: { ...typography.label, color: colors.text },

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
		gap: 6,
		paddingVertical: 11,
		borderRadius: radius.md,
		backgroundColor: colors.accent,
	},
	adminActionBtnDanger: {
		flex: 1,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: 6,
		paddingVertical: 11,
		borderRadius: radius.md,
		backgroundColor: colors.danger,
	},
	adminActionText: { color: '#fff', fontWeight: '600', fontSize: 14 },

	errorText: { ...typography.body, color: colors.danger, textAlign: 'center' },
	retryBtn: {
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
