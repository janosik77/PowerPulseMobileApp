export function isAdminUser(user) {
	return (
		user?.roleId === 1 ||
		user?.role?.toUpperCase() === 'ADMIN' ||
		user?.roleName?.toUpperCase() === 'ADMIN'
	);
}

export function filterKnowledgeArticles(articles, search, filterMode) {
	return articles.filter((article) => {
		const normalizedSearch = search?.toLowerCase?.() ?? '';
		const matchesSearch =
			!normalizedSearch ||
			article.title?.toLowerCase().includes(normalizedSearch) ||
			article.category?.name?.toLowerCase().includes(normalizedSearch);
		const matchesFilter =
			filterMode === 'all' ||
			(filterMode === 'favorites' && article.isFavorite);
		return matchesSearch && matchesFilter;
	});
}

export function getEmptyStateText(filterMode) {
	return filterMode === 'favorites' ? 'No favourite articles' : 'No articles';
}

export function getEmptyStateIcon(filterMode) {
	return filterMode === 'favorites' ? 'heart-outline' : 'book-outline';
}
