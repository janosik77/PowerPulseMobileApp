import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { resolveMediaUrl } from '../services/api';
import theme from '../theme';

export default function CustomerListItem({ customer, onPress }) {
	const name = customer.companyName || `Customer #${customer.id}`;
	const contact =
		customer.contactPersonFullName ||
		[customer.contactPerson?.firstName, customer.contactPerson?.lastName]
			.filter(Boolean)
			.join(' ') ||
		null;
	const avatarUrl = resolveMediaUrl(customer.avatarUrl);

	return (
		<TouchableOpacity
			style={styles.container}
			onPress={onPress}
			activeOpacity={0.75}
		>
			<View style={styles.row}>
				<View style={styles.avatar}>
					{avatarUrl ? (
						<Image
							source={{ uri: avatarUrl }}
							style={styles.avatarImg}
							resizeMode='cover'
						/>
					) : (
						<Text style={styles.avatarText}>
							{name.charAt(0).toUpperCase()}
						</Text>
					)}
				</View>
				<View style={styles.info}>
					<Text style={styles.name} numberOfLines={1}>
						{name}
					</Text>
					{contact ? (
						<Text style={styles.contact} numberOfLines={1}>
							{contact}
						</Text>
					) : null}
				</View>
			</View>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: theme.colors.surface,
		borderRadius: theme.radius.md,
		borderWidth: 1,
		borderColor: theme.colors.border,
		marginBottom: theme.spacing.sm,
		padding: theme.spacing.md,
	},
	row: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	avatar: {
		width: 52,
		height: 52,
		borderRadius: theme.radius.full,
		backgroundColor: theme.colors.accent,
		alignItems: 'center',
		justifyContent: 'center',
		marginRight: theme.spacing.md,
		overflow: 'hidden',
	},
	avatarImg: {
		width: 52,
		height: 52,
		borderRadius: theme.radius.full,
	},
	avatarText: {
		...theme.typography.h4,
		color: theme.colors.text,
	},
	info: {
		flex: 1,
	},
	name: {
		...theme.typography.label,
		color: theme.colors.text,
	},
	contact: {
		...theme.typography.bodySmall,
		color: theme.colors.textSecondary,
		marginTop: 2,
	},
});
