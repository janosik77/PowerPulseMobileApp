import { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import {
	fetchKnowledgeArticlesAPI,
	toggleArticleFavoriteAPI,
} from '../../../services/knowledgeService';
import {
	filterKnowledgeArticles,
	isAdminUser,
} from '../utils/knowledgeBaseListHelpers';

export function useKnowledgeBaseList(navigation) {
	const { user } = useSelector((state) => state.auth);
	const [articles, setArticles] = useState([]);
	const [search, setSearch] = useState('');
	const [filterMode, setFilterMode] = useState('all');
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);
	const [error, setError] = useState(null);
	const [togglingId, setTogglingId] = useState(null);

	const loadArticles = useCallback(() => {
		setError(null);
		fetchKnowledgeArticlesAPI(user?.id)
			.then((data) => setArticles(data || []))
			.catch((e) => setError(e.message))
			.finally(() => {
				setLoading(false);
				setRefreshing(false);
			});
	}, [user?.id]);

	useFocusEffect(loadArticles);

	const onRefresh = useCallback(() => {
		setRefreshing(true);
		loadArticles();
	}, [loadArticles]);

	const handleToggleFavorite = useCallback(
		async (article) => {
			if (!user?.id || togglingId === article.id) return;
			setArticles((prev) =>
				prev.map((a) =>
					a.id === article.id
						? {
								...a,
								isFavorite: !a.isFavorite,
								favoritesCount: a.isFavorite
									? Math.max(0, (a.favoritesCount ?? 1) - 1)
									: (a.favoritesCount ?? 0) + 1,
							}
						: a,
				),
			);
			setTogglingId(article.id);
			try {
				await toggleArticleFavoriteAPI(article.id, user.id);
			} catch {
				setArticles((prev) =>
					prev.map((a) =>
						a.id === article.id
							? {
									...a,
									isFavorite: article.isFavorite,
									favoritesCount: article.favoritesCount,
								}
							: a,
					),
				);
			} finally {
				setTogglingId(null);
			}
		},
		[user?.id, togglingId],
	);

	const handleOpenArticle = useCallback(
		(article) => {
			navigation.navigate('KnowledgeArticle', { articleId: article.id });
		},
		[navigation],
	);

	const handleCreateArticle = useCallback(() => {
		navigation.navigate('KnowledgeArticleForm', { mode: 'create' });
	}, [navigation]);

	const filteredArticles = useMemo(
		() => filterKnowledgeArticles(articles, search, filterMode),
		[articles, filterMode, search],
	);

	const isAdmin = isAdminUser(user);

	return {
		user,
		isAdmin,
		articles,
		search,
		setSearch,
		filterMode,
		setFilterMode,
		loading,
		refreshing,
		error,
		togglingId,
		filteredArticles,
		loadArticles,
		onRefresh,
		handleToggleFavorite,
		handleOpenArticle,
		handleCreateArticle,
	};
}
