import { StyleSheet, Platform } from 'react-native';
import theme from '../../../theme';

const { colors, spacing, radius, typography } = theme;

const styles = StyleSheet.create({
	screen: { flex: 1, backgroundColor: colors.background },
	container: {
		padding: spacing.md,
		paddingBottom: spacing.xxl,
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
	input: {
		backgroundColor: colors.card,
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: radius.md,
		color: colors.text,
		paddingHorizontal: spacing.md,
		paddingVertical: Platform.OS === 'ios' ? 12 : 10,
		fontSize: 15,
	},
	textArea: {
		minHeight: 80,
		paddingTop: Platform.OS === 'ios' ? 12 : 10,
	},
	segment: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 6,
	},
	segBtn: {
		paddingVertical: 8,
		paddingHorizontal: 12,
		borderRadius: radius.md,
		borderWidth: 1,
		borderColor: colors.border,
		backgroundColor: colors.card,
	},
	segBtnActive: {
		backgroundColor: colors.accent,
		borderColor: colors.accent,
	},
	segBtnDisabled: { opacity: 0.5 },
	segText: { color: colors.muted, fontSize: 13, fontWeight: '500' },
	segTextActive: { color: '#fff', fontWeight: '700' },
	segTextDisabled: { color: colors.muted },
	assignedNote: {
		...typography.body,
		color: colors.muted,
		fontStyle: 'italic',
		marginBottom: spacing.md,
	},
	actions: {
		flexDirection: 'row',
		gap: spacing.sm,
		marginTop: spacing.xl,
	},
	cancelBtn: {
		flex: 1,
		paddingVertical: 14,
		borderRadius: radius.md,
		borderWidth: 1,
		borderColor: colors.border,
		alignItems: 'center',
	},
	cancelText: { color: colors.text, fontWeight: '600', fontSize: 15 },
	saveBtn: {
		flex: 2,
		paddingVertical: 14,
		borderRadius: radius.md,
		backgroundColor: colors.accent,
		alignItems: 'center',
	},
	saveText: { color: '#fff', fontWeight: '700', fontSize: 15 },
	photoPickerBtn: {
		width: 120,
		height: 120,
		borderRadius: radius.md,
		overflow: 'hidden',
		alignSelf: 'center',
		marginBottom: spacing.sm,
		borderWidth: 1,
		borderColor: colors.border,
	},
	photoPreview: { width: 120, height: 120 },
	photoPlaceholder: {
		flex: 1,
		backgroundColor: colors.card,
		alignItems: 'center',
		justifyContent: 'center',
		gap: 6,
	},
	photoPlaceholderText: { ...typography.caption, color: colors.muted },
	photoRemoveBtn: { alignSelf: 'center', marginBottom: spacing.md },
	photoRemoveText: { ...typography.caption, color: colors.danger },
});

export default styles;
