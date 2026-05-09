import { PUBLISH_STATUSES } from '../constants/publishStatusOptions';

export function getInitialKnowledgeArticleFormValues(article) {
	return {
		title: article?.title ?? '',
		content: article?.content ?? '',
		status: article?.status ?? 1,
		categoryId: article?.categoryId ?? null,
		showStatusPicker: false,
		showCategoryPicker: false,
	};
}

export function getSelectedStatusLabel(status) {
	return PUBLISH_STATUSES.find((s) => s.value === status)?.label ?? '—';
}

export function getSelectedCategoryLabel(categories, categoryId) {
	return categories.find((c) => c.id === categoryId)?.name ?? 'No category';
}
