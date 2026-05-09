import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/knowledgeBaseStyles';

export default function ArticleCard({
	article,
	onPress,
	onToggleFavorite,
	toggling,
}) {
	return (
		<TouchableOpacity
			style={styles.card}
			onPress={onPress}
			activeOpacity={0.75}
		>
			<View style={styles.cardTopRow}>
				<View style={styles.cardIconRow}>
					<View style={styles.bookIcon}>
						<Ionicons
							name='document-text-outline'
							size={18}
							color={theme.colors.accent}
						/>
					</View>
					{article.category?.name && (
						<View style={styles.categoryBadge}>
							<Text style={styles.categoryText}>{article.category.name}</Text>
						</View>
					)}
				</View>
				<TouchableOpacity
					style={styles.favoriteBtn}
					onPress={(e) => {
						e.stopPropagation?.();
						onToggleFavorite();
					}}
					disabled={toggling}
					hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
				>
					<Ionicons
						name={article.isFavorite ? 'heart' : 'heart-outline'}
						size={20}
						color={
							article.isFavorite ? theme.colors.danger : theme.colors.muted
						}
					/>
				</TouchableOpacity>
			</View>

			<Text style={styles.articleTitle}>{article.title}</Text>

			<View style={styles.metaRow}>
				{article.views != null && (
					<>
						<Ionicons name='eye-outline' size={12} color={theme.colors.muted} />
						<Text style={styles.metaText}>{article.views} wyświetleń</Text>
					</>
				)}
				{article.favoritesCount != null && article.favoritesCount > 0 && (
					<>
						<Text style={styles.metaDot}>·</Text>
						<Ionicons name='heart' size={11} color={theme.colors.danger} />
						<Text style={styles.metaText}>{article.favoritesCount}</Text>
					</>
				)}
			</View>
		</TouchableOpacity>
	);
}
