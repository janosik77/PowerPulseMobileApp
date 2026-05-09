import { StyleSheet } from 'react-native';
import theme from '../../../theme';

const styles = StyleSheet.create({
	safe: {
		flex: 1,
		backgroundColor: theme.colors.background,
	},
	scroll: {
		flex: 1,
	},
	container: {
		paddingHorizontal: theme.spacing.md,
		paddingBottom: theme.spacing.xxl,
	},
	header: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingTop: theme.spacing.xxl,
		paddingBottom: theme.spacing.md,
	},
	headerTitle: {
		...theme.typography.h1,
		color: theme.colors.text,
	},
	headerSubtitle: {
		...theme.typography.bodySmall,
		color: theme.colors.muted,
		marginTop: 2,
	},
	avatar: {
		width: 42,
		height: 42,
		borderRadius: theme.radius.full,
		backgroundColor: theme.colors.accent,
		alignItems: 'center',
		justifyContent: 'center',
	},
	avatarText: {
		fontSize: 15,
		fontWeight: '700',
		color: '#fff',
	},
	userCard: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: theme.colors.surface,
		borderRadius: theme.radius.md,
		borderWidth: 1,
		borderColor: theme.colors.border,
		padding: theme.spacing.md,
		marginBottom: theme.spacing.lg,
		gap: theme.spacing.sm,
	},
	userCardName: {
		flex: 1,
		...theme.typography.h4,
		color: theme.colors.text,
	},
	roleBadge: {
		backgroundColor: theme.colors.accent + '22',
		borderRadius: theme.radius.full,
		paddingHorizontal: theme.spacing.sm,
		paddingVertical: 3,
	},
	roleText: {
		fontSize: 11,
		fontWeight: '600',
		color: theme.colors.accent,
		textTransform: 'uppercase',
	},
	sectionLabel: {
		...theme.typography.caption,
		color: theme.colors.muted,
		letterSpacing: 1,
		marginBottom: theme.spacing.sm,
	},
	modulesList: {
		borderRadius: theme.radius.md,
		borderWidth: 1,
		borderColor: theme.colors.border,
		backgroundColor: theme.colors.surface,
		overflow: 'hidden',
		marginBottom: theme.spacing.lg,
	},
	moduleRow: {
		flexDirection: 'row',
		alignItems: 'center',
		padding: theme.spacing.md,
		borderBottomWidth: 1,
		borderBottomColor: theme.colors.border,
	},
	iconWrapper: {
		width: 40,
		height: 40,
		borderRadius: theme.radius.sm,
		alignItems: 'center',
		justifyContent: 'center',
		marginRight: theme.spacing.sm,
	},
	moduleText: {
		flex: 1,
	},
	moduleLabel: {
		...theme.typography.h4,
		color: theme.colors.text,
	},
	moduleDesc: {
		...theme.typography.bodySmall,
		color: theme.colors.muted,
		marginTop: 2,
	},
	logoutBtn: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: theme.colors.dangerBg,
		borderRadius: theme.radius.md,
		borderWidth: 1,
		borderColor: theme.colors.danger + '50',
		paddingVertical: theme.spacing.md,
		gap: theme.spacing.sm,
		marginBottom: theme.spacing.md,
	},
	logoutLabel: {
		...theme.typography.button,
		color: theme.colors.danger,
		fontSize: 15,
	},
	version: {
		textAlign: 'center',
		...theme.typography.caption,
		color: theme.colors.muted,
		marginTop: theme.spacing.sm,
	},
});

export default styles;
