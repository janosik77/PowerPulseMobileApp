import { StyleSheet, Platform } from 'react-native';
import theme from '../../../theme';

const { colors, spacing, radius, typography } = theme;

const styles = StyleSheet.create({
	safe: { flex: 1, backgroundColor: colors.background },
	container: {
		padding: spacing.md,
		paddingBottom: spacing.xxl,
	},
	center: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: colors.background,
	},

	sectionTitle: {
		marginTop: spacing.lg,
		marginBottom: spacing.sm,
		borderBottomWidth: 1,
		borderBottomColor: colors.border,
		paddingBottom: spacing.xs,
	},
	sectionTitleText: {
		...typography.caption,
		color: colors.accent,
		fontWeight: '700',
		letterSpacing: 0.8,
		textTransform: 'uppercase',
	},

	field: { marginBottom: spacing.md },
	label: { ...typography.caption, color: colors.muted, marginBottom: 6 },
	required: { color: colors.danger },

	row: {
		flexDirection: 'row',
		gap: spacing.sm,
	},
	flex1: { flex: 1 },
	streetCol: { flex: 2 },

	input: {
		backgroundColor: colors.card,
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: radius.md,
		paddingHorizontal: spacing.md,
		paddingVertical: Platform.OS === 'ios' ? 14 : 12,
		color: colors.text,
		fontSize: typography.body.fontSize,
	},
	textArea: {
		minHeight: 92,
		paddingTop: 12,
	},

	selectBtn: {
		backgroundColor: colors.card,
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: radius.md,
		paddingHorizontal: spacing.md,
		paddingVertical: Platform.OS === 'ios' ? 14 : 12,
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	selectBtnText: {
		color: colors.text,
		fontSize: typography.body.fontSize,
		flex: 1,
	},
	selectBtnTextMuted: {
		color: colors.muted,
	},
	selectChevron: {
		color: colors.muted,
	},
	pickerList: {
		marginTop: 6,
		maxHeight: 220,
		backgroundColor: colors.card,
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: radius.md,
	},
	pickerItem: {
		paddingHorizontal: spacing.md,
		paddingVertical: 12,
		borderBottomWidth: StyleSheet.hairlineWidth,
		borderBottomColor: colors.border,
	},
	pickerItemActive: {
		backgroundColor: colors.accentBg,
	},
	pickerItemText: {
		color: colors.text,
	},
	pickerItemTextActive: {
		color: colors.accent,
		fontWeight: '700',
	},

	photoPickerBtn: {
		width: 120,
		height: 120,
		alignSelf: 'center',
		borderRadius: 16,
		overflow: 'hidden',
		backgroundColor: colors.surface,
		borderWidth: 1,
		borderColor: colors.border,
		alignItems: 'center',
		justifyContent: 'center',
		marginBottom: spacing.sm,
	},
	photoPreview: {
		width: '100%',
		height: '100%',
		resizeMode: 'cover',
	},
	photoPlaceholder: {
		alignItems: 'center',
		justifyContent: 'center',
		gap: 8,
	},
	photoPlaceholderIcon: {
		color: colors.muted,
	},
	photoPlaceholderText: {
		color: colors.muted,
		fontSize: 14,
		fontWeight: '600',
	},
	photoRemoveBtn: {
		alignSelf: 'center',
		paddingVertical: 8,
		paddingHorizontal: 12,
		marginBottom: spacing.lg,
	},
	photoRemoveText: {
		color: colors.danger,
		fontWeight: '600',
	},

	actions: {
		flexDirection: 'row',
		gap: spacing.sm,
		marginTop: spacing.lg,
	},
	cancelBtn: {
		flex: 1,
		paddingVertical: 14,
		borderRadius: radius.md,
		borderWidth: 1,
		borderColor: colors.border,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: colors.surface,
	},
	cancelText: {
		color: colors.text,
		fontWeight: '600',
	},
	submitBtn: {
		flex: 1,
		paddingVertical: 14,
		borderRadius: radius.md,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: colors.accent,
	},
	disabled: {
		opacity: 0.6,
	},
	submitText: {
		color: '#fff',
		fontWeight: '700',
	},
});

export default styles;
