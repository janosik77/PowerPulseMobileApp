import { StyleSheet } from 'react-native';
import theme from '../../../theme';

const styles = StyleSheet.create({
	safe: { flex: 1, backgroundColor: theme.colors.background },
	scroll: { flex: 1 },
	content: { padding: 16, paddingBottom: 40 },
	sectionLabel: {
		color: theme.colors.muted,
		fontSize: 12,
		fontWeight: '600',
		textTransform: 'uppercase',
		letterSpacing: 0.6,
		marginBottom: 6,
		marginTop: 16,
	},
	input: {
		backgroundColor: theme.colors.card,
		borderWidth: 1,
		borderColor: theme.colors.border,
		borderRadius: theme.radius.md,
		paddingHorizontal: 14,
		paddingVertical: 12,
		color: theme.colors.text,
		fontSize: 15,
	},
	textarea: {
		minHeight: 180,
		paddingTop: 12,
	},
	selectBtn: {
		backgroundColor: theme.colors.card,
		borderWidth: 1,
		borderColor: theme.colors.border,
		borderRadius: theme.radius.md,
		paddingHorizontal: 14,
		paddingVertical: 12,
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	selectBtnText: { color: theme.colors.text, fontSize: 15 },
	pickerList: {
		backgroundColor: theme.colors.card,
		borderWidth: 1,
		borderColor: theme.colors.border,
		borderRadius: theme.radius.md,
		marginTop: 4,
		overflow: 'hidden',
	},
	pickerItem: {
		paddingHorizontal: 14,
		paddingVertical: 12,
		borderBottomWidth: 1,
		borderBottomColor: theme.colors.border,
	},
	pickerItemActive: { backgroundColor: theme.colors.accent + '22' },
	pickerItemText: { color: theme.colors.text, fontSize: 15 },
	pickerItemTextActive: { color: theme.colors.accent, fontWeight: '600' },
	submitBtn: {
		marginTop: 32,
		backgroundColor: theme.colors.accent,
		borderRadius: theme.radius.md,
		paddingVertical: 15,
		alignItems: 'center',
	},
	submitBtnDisabled: { opacity: 0.6 },
	submitBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default styles;
