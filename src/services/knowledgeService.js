import { API_BASE_URL, getAuthHeaders } from './api/client';

export async function fetchKnowledgeArticlesAPI(currentUserId) {
	const headers = await getAuthHeaders();
	const url = currentUserId
		? `${API_BASE_URL}/knowledge/articles?currentUserId=${encodeURIComponent(currentUserId)}`
		: `${API_BASE_URL}/knowledge/articles`;
	const res = await fetch(url, { headers });
	if (!res.ok) throw new Error(`Failed to fetch articles (${res.status})`);
	return await res.json();
}

export async function fetchKnowledgeArticleByIdAPI(id, currentUserId) {
	const headers = await getAuthHeaders();
	const url = currentUserId
		? `${API_BASE_URL}/knowledge/articles/${encodeURIComponent(id)}?currentUserId=${encodeURIComponent(currentUserId)}`
		: `${API_BASE_URL}/knowledge/articles/${encodeURIComponent(id)}`;
	const res = await fetch(url, { headers });
	if (!res.ok) throw new Error(`Failed to fetch article (${res.status})`);
	return await res.json();
}

export async function markArticleReadAPI(articleId, userId) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/knowledge/articles/${encodeURIComponent(articleId)}/read?userId=${encodeURIComponent(userId)}`,
		{ method: 'POST', headers },
	);
	if (!res.ok) throw new Error(`Failed to mark as read (${res.status})`);
}

export async function toggleArticleFavoriteAPI(articleId, userId) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/knowledge/articles/${encodeURIComponent(articleId)}/favorite?userId=${encodeURIComponent(userId)}`,
		{ method: 'POST', headers },
	);
	if (!res.ok) throw new Error(`Failed to toggle favorite (${res.status})`);
}

export async function fetchKnowledgeCategoriesAPI() {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/knowledge/categories`, { headers });
	if (!res.ok) throw new Error(`Failed to fetch categories (${res.status})`);
	return await res.json();
}

export async function createKnowledgeArticleAPI(data, createdByUserId) {
	const headers = await getAuthHeaders();
	const url = createdByUserId
		? `${API_BASE_URL}/knowledge/articles?createdByUserId=${encodeURIComponent(createdByUserId)}`
		: `${API_BASE_URL}/knowledge/articles`;
	const res = await fetch(url, {
		method: 'POST',
		headers,
		body: JSON.stringify(data),
	});
	if (!res.ok) throw new Error(`Failed to create article (${res.status})`);
	return await res.json();
}

export async function updateKnowledgeArticleAPI(id, data) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/knowledge/articles/${encodeURIComponent(id)}`,
		{
			method: 'PUT',
			headers,
			body: JSON.stringify(data),
		},
	);
	if (!res.ok) throw new Error(`Failed to update article (${res.status})`);
	return await res.json();
}

export async function deleteKnowledgeArticleAPI(id) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/knowledge/articles/${encodeURIComponent(id)}`,
		{
			method: 'DELETE',
			headers,
		},
	);
	if (!res.ok) throw new Error(`Failed to delete article (${res.status})`);
}

export async function createKnowledgeCategoryAPI(name) {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/knowledge/categories`, {
		method: 'POST',
		headers,
		body: JSON.stringify({ name }),
	});
	if (!res.ok) throw new Error(`Failed to create category (${res.status})`);
	return await res.json();
}
