import { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { useSelector } from 'react-redux';
import {
	createKnowledgeArticleAPI,
	fetchKnowledgeCategoriesAPI,
	updateKnowledgeArticleAPI,
} from '../../../services/knowledgeService';
import {
	getInitialKnowledgeArticleFormValues,
	getSelectedCategoryLabel,
	getSelectedStatusLabel,
} from '../utils/knowledgeArticleFormHelpers';
import { validateKnowledgeArticleForm } from '../utils/knowledgeArticleFormValidation';
import { mapKnowledgeArticleFormToPayload } from '../utils/knowledgeArticleFormMapper';

export function useKnowledgeArticleForm(route, navigation) {
	const { mode = 'create', article } = route.params ?? {};
	const { user } = useSelector((state) => state.auth);

	const [values, setValues] = useState(() =>
		getInitialKnowledgeArticleFormValues(article),
	);
	const [categories, setCategories] = useState([]);
	const [submitting, setSubmitting] = useState(false);

	const setField = useCallback((field, value) => {
		setValues((prev) => ({ ...prev, [field]: value }));
	}, []);

	const loadCategories = useCallback(() => {
		fetchKnowledgeCategoriesAPI()
			.then(setCategories)
			.catch(() => {});
	}, []);

	useEffect(() => {
		loadCategories();
	}, [loadCategories]);

	const toggleStatusPicker = useCallback(() => {
		setValues((prev) => ({
			...prev,
			showStatusPicker: !prev.showStatusPicker,
			showCategoryPicker: false,
		}));
	}, []);

	const toggleCategoryPicker = useCallback(() => {
		setValues((prev) => ({
			...prev,
			showCategoryPicker: !prev.showCategoryPicker,
			showStatusPicker: false,
		}));
	}, []);

	const selectedStatusLabel = useMemo(
		() => getSelectedStatusLabel(values.status),
		[values.status],
	);
	const selectedCategoryLabel = useMemo(
		() => getSelectedCategoryLabel(categories, values.categoryId),
		[categories, values.categoryId],
	);

	const handleSubmit = useCallback(async () => {
		const validationError = validateKnowledgeArticleForm(values);
		if (validationError || submitting) {
			if (validationError) {
				Alert.alert('Error', validationError);
			}
			return;
		}

		setSubmitting(true);
		try {
			const payload = mapKnowledgeArticleFormToPayload(values);
			if (mode === 'edit' && article?.id) {
				await updateKnowledgeArticleAPI(article.id, payload);
				Alert.alert('Success', 'Article updated.', [
					{ text: 'OK', onPress: () => navigation.goBack() },
				]);
			} else {
				await createKnowledgeArticleAPI(payload, user?.id);
				Alert.alert('Success', 'Article created.', [
					{ text: 'OK', onPress: () => navigation.goBack() },
				]);
			}
		} catch (e) {
			Alert.alert('Error', e.message ?? 'Failed to save article.');
		} finally {
			setSubmitting(false);
		}
	}, [article?.id, mode, navigation, submitting, user?.id, values]);

	return {
		mode,
		values,
		setField,
		categories,
		submitting,
		selectedStatusLabel,
		selectedCategoryLabel,
		loadCategories,
		toggleStatusPicker,
		toggleCategoryPicker,
		handleSubmit,
	};
}
