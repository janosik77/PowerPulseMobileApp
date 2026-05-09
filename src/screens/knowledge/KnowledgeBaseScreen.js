import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlatList, RefreshControl } from 'react-native';
import theme from '../../theme';
import { FILTER_OPTIONS } from './constants/knowledgeFilterOptions';
import { useKnowledgeBaseList } from './hooks/useKnowledgeBaseList';
import KnowledgeSearchBar from './components/list/KnowledgeSearchBar';
import KnowledgeFilterChips from './components/list/KnowledgeFilterChips';
import ArticleCard from './components/list/ArticleCard';
import KnowledgeEmptyState from './components/list/KnowledgeEmptyState';
import KnowledgeErrorState from './components/list/KnowledgeErrorState';
import AddArticleFab from './components/list/AddArticleFab';
import styles from './styles/knowledgeBaseStyles';

export default function KnowledgeBaseScreen({ navigation }) {
	const {
		isAdmin,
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
	} = useKnowledgeBaseList(navigation);

	return (
		<SafeAreaView style={styles.safe}>
			<KnowledgeSearchBar value={search} onChangeText={setSearch} />

			<KnowledgeFilterChips
				options={FILTER_OPTIONS}
				activeFilter={filterMode}
				onFilterChange={setFilterMode}
			/>

			{error ? (
				<KnowledgeErrorState error={error} onRetry={loadArticles} />
			) : (
				<FlatList
					data={filteredArticles}
					keyExtractor={(item) => String(item.id)}
					contentContainerStyle={styles.list}
					refreshControl={
						<RefreshControl
							refreshing={refreshing}
							onRefresh={onRefresh}
							tintColor={theme.colors.accent}
							colors={[theme.colors.accent]}
						/>
					}
					ListEmptyComponent={
						<KnowledgeEmptyState loading={loading} filterMode={filterMode} />
					}
					renderItem={({ item }) => (
						<ArticleCard
							article={item}
							onPress={() => handleOpenArticle(item)}
							onToggleFavorite={() => handleToggleFavorite(item)}
							toggling={togglingId === item.id}
						/>
					)}
				/>
			)}

			{isAdmin && <AddArticleFab onPress={handleCreateArticle} />}
		</SafeAreaView>
	);
}
