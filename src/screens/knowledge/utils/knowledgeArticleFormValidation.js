export function validateKnowledgeArticleForm(values) {
	if (!values.title.trim()) {
		return 'Title is required.';
	}
	if (!values.content.trim()) {
		return 'Article content is required.';
	}
	return null;
}
