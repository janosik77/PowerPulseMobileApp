import { useState, useCallback } from 'react';
import { Alert } from 'react-native';
import { useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import {
	fetchKnowledgeArticleByIdAPI,
	markArticleReadAPI,
	toggleArticleFavoriteAPI,
	deleteKnowledgeArticleAPI,
} from '../../../services/knowledgeService';
import { isAdminUser } from '../utils/knowledgeArticleDetailsHelpers';

export function useKnowledgeArticleDetails(route, navigation) {
	const { articleId } = route.params ?? {};
	const { user } = useSelector((state) => state.auth);

	const [article, setArticle] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [isFavorite, setIsFavorite] = useState(false);
	const [favoritesCount, setFavoritesCount] = useState(0);
	const [toggling, setToggling] = useState(false);

	const load = useCallback(() => {
		if (!articleId) {
			setLoading(false);
			return;
		}
		setLoading(true);
		setError(null);
		fetchKnowledgeArticleByIdAPI(articleId, user?.id)
			.then((data) => {
				setArticle(data);
				setIsFavorite(!!data.isFavorite);
				setFavoritesCount(data.favoritesCount ?? 0);
				if (user?.id) {
					markArticleReadAPI(articleId, user.id).catch(() => {});
				}
			})
			.catch((e) => setError(e.message))
			.finally(() => setLoading(false));
	}, [articleId, user?.id]);

	useFocusEffect(load);

	const handleToggleFavorite = useCallback(async () => {
		if (!user?.id || toggling || !article?.id) return;
		const prevFav = isFavorite;
		const prevCount = favoritesCount;
		setIsFavorite(!prevFav);
		setFavoritesCount(prevFav ? Math.max(0, prevCount - 1) : prevCount + 1);
		setToggling(true);
		try {
			await toggleArticleFavoriteAPI(article.id, user.id);
		} catch {
			setIsFavorite(prevFav);
			setFavoritesCount(prevCount);
		} finally {
			setToggling(false);
		}
	}, [article?.id, favoritesCount, isFavorite, toggling, user?.id]);

	const isAdmin = isAdminUser(user);

	const handleDelete = useCallback(() => {
		Alert.alert(
			'Delete Article',
			`Are you sure you want to delete article “${article?.title}”?`,
			[
				{ text: 'Cancel', style: 'cancel' },
				{
					text: 'Delete',
					style: 'destructive',
					onPress: async () => {
						try {
							await deleteKnowledgeArticleAPI(article.id);
							navigation.goBack();
						} catch (e) {
							Alert.alert('Error', e.message);
						}
					},
				},
			],
		);
	}, [article?.id, article?.title, navigation]);

	return {
		article,
		loading,
		error,
		isFavorite,
		favoritesCount,
		toggling,
		isAdmin,
		load,
		handleToggleFavorite,
		handleDelete,
	};
}
