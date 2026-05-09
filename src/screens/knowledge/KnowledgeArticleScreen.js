import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, ScrollView, ActivityIndicator } from 'react-native';
import theme from '../../theme';
import { useKnowledgeArticleDetails } from './hooks/useKnowledgeArticleDetails';
import ArticleMetaBar from './components/detail/ArticleMetaBar';
import ArticleContent from './components/detail/ArticleContent';
import ArticleTags from './components/detail/ArticleTags';
import ArticleAdminBar from './components/detail/ArticleAdminBar';
import ArticleErrorState from './components/detail/ArticleErrorState';
import styles from './styles/knowledgeArticleStyles';

export default function KnowledgeArticleScreen({ route, navigation }) {
	const {
		article,
		loading,
		error,
		isFavorite,
		favoritesCount,
		toggling,
		isAdmin,
		handleToggleFavorite,
		handleDelete,
	} = useKnowledgeArticleDetails(route, navigation);

	if (loading) {
		return (
			<View style={styles.center}>
				<ActivityIndicator color={theme.colors.accent} size='large' />
			</View>
		);
	}

	if (error || !article) {
		return (
			<ArticleErrorState error={error} onBack={() => navigation.goBack()} />
		);
	}

	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.container}
				showsVerticalScrollIndicator={false}
			>
				<ArticleMetaBar
					article={article}
					isFavorite={isFavorite}
					favoritesCount={favoritesCount}
					toggling={toggling}
					onToggleFavorite={handleToggleFavorite}
				/>

				<ArticleContent article={article} />

				<ArticleTags article={article} />
			</ScrollView>

			{isAdmin && (
				<ArticleAdminBar
					article={article}
					navigation={navigation}
					onDelete={handleDelete}
				/>
			)}
		</SafeAreaView>
	);
}
