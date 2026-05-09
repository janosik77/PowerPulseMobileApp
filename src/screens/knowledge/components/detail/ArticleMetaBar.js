import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/knowledgeArticleStyles';

export default function ArticleMetaBar({
	article,
	isFavorite,
	favoritesCount,
	toggling,
	onToggleFavorite,
}) {
	return (
		<View style={styles.metaRow}>
			<View style={styles.metaLeft}>
				{article.category?.name && (
					<View style={styles.categoryBadge}>
						<Ionicons
							name='folder-outline'
							size={12}
							color={theme.colors.info}
						/>
						<Text style={styles.categoryText}>{article.category.name}</Text>
					</View>
				)}
				{article.views != null && (
					<View style={styles.viewsBadge}>
						<Ionicons name='eye-outline' size={12} color={theme.colors.muted} />
						<Text style={styles.viewsText}>{article.views} wyświetleń</Text>
					</View>
				)}
			</View>
			<TouchableOpacity
				style={styles.favoriteBtn}
				onPress={onToggleFavorite}
				disabled={toggling}
				hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
			>
				<Ionicons
					name={isFavorite ? 'heart' : 'heart-outline'}
					size={22}
					color={isFavorite ? theme.colors.danger : theme.colors.muted}
				/>
				{favoritesCount > 0 && (
					<Text
						style={[
							styles.viewsText,
							{
								color: isFavorite ? theme.colors.danger : theme.colors.muted,
								marginTop: 2,
							},
						]}
					>
						{favoritesCount}
					</Text>
				)}
			</TouchableOpacity>
		</View>
	);
}
