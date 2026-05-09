export function mapKnowledgeArticleFormToPayload(values) {
	return {
		title: values.title.trim(),
		content: values.content.trim(),
		status: values.status,
		...(values.categoryId ? { categoryId: values.categoryId } : {}),
	};
}
