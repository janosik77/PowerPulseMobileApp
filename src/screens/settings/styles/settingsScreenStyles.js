import { StyleSheet } from 'react-native';
import theme from '../../../theme';

const styles = StyleSheet.create({
	safe: { flex: 1, backgroundColor: theme.colors.background },
	scroll: { flex: 1 },
	container: {
		padding: theme.spacing.md,
		paddingBottom: theme.spacing.xxl,
	},
	userCard: {
		backgroundColor: theme.colors.surface,
		borderRadius: theme.radius.lg,
		borderWidth: 1,
		borderColor: theme.colors.border,
		alignItems: 'center',
		padding: theme.spacing.lg,
		marginBottom: theme.spacing.lg,
	},
	avatarWrapper: { marginBottom: theme.spacing.sm },
	avatar: {
		width: 64,
		height: 64,
		borderRadius: 32,
		backgroundColor: theme.colors.accent + '22',
		alignItems: 'center',
		justifyContent: 'center',
	},
	userName: {
		...theme.typography.h3,
		color: theme.colors.text,
		textAlign: 'center',
	},
	userEmail: {
		...theme.typography.bodySmall,
		color: theme.colors.muted,
		marginTop: 4,
	},
	roleBadge: {
		marginTop: theme.spacing.sm,
		backgroundColor: theme.colors.accent + '22',
		borderRadius: theme.radius.full,
		paddingHorizontal: 12,
		paddingVertical: 4,
	},
	roleText: { fontSize: 12, fontWeight: '600', color: theme.colors.accent },
	section: { marginBottom: theme.spacing.lg },
	sectionTitle: {
		...theme.typography.label,
		color: theme.colors.muted,
		textTransform: 'uppercase',
		letterSpacing: 0.5,
		marginBottom: theme.spacing.sm,
	},
	infoCard: {
		backgroundColor: theme.colors.surface,
		borderRadius: theme.radius.md,
		borderWidth: 1,
		borderColor: theme.colors.border,
		overflow: 'hidden',
	},
	infoRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: theme.spacing.sm,
		padding: theme.spacing.md,
		borderBottomWidth: 1,
		borderBottomColor: theme.colors.border,
	},
	infoText: { flex: 1 },
	infoLabel: {
		...theme.typography.bodySmall,
		color: theme.colors.muted,
		marginBottom: 2,
	},
	infoValue: { ...theme.typography.body, color: theme.colors.text },
	logoutBtn: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: theme.colors.danger,
		borderRadius: theme.radius.md,
		paddingVertical: 14,
		gap: theme.spacing.sm,
		marginTop: theme.spacing.sm,
	},
	logoutText: { ...theme.typography.button, color: '#fff', fontSize: 15 },
});

export default styles;
