export function getUserDisplayName(user) {
	return user
		? `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() ||
				user.email ||
				'User'
		: '—';
}
