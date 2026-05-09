export function getUserDisplayName(user) {
	if (!user) {
		return 'User';
	}

	return (
		`${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() ||
		user.email ||
		'User'
	);
}

export function getUserInitials(userDisplayName) {
	return userDisplayName
		.split(' ')
		.map((name) => name[0])
		.join('')
		.toUpperCase()
		.slice(0, 2);
}
