export function isAdminUser(user) {
	return (
		user?.roleId === 1 ||
		user?.role?.toUpperCase() === 'ADMIN' ||
		user?.roleName?.toUpperCase() === 'ADMIN'
	);
}

export function formatArticleDate(dateValue) {
	if (!dateValue) return '';
	return new Date(dateValue).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	});
}

export function getTagLabel(tag) {
	return typeof tag === 'string' ? tag : tag?.name;
}
