import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/knowledgeArticleStyles';
import { formatArticleDate } from '../../utils/knowledgeArticleDetailsHelpers';

export default function ArticleContent({ article }) {
	return (
		<>
			<Text style={styles.title}>{article.title}</Text>

			{article.createdAt && (
				<Text style={styles.dateText}>
					{formatArticleDate(article.createdAt)}
				</Text>
			)}

			<View style={styles.divider} />

			{article.content ? (
				<Text style={styles.content}>{article.content}</Text>
			) : (
				<View style={styles.emptyContent}>
					<Ionicons
						name='document-outline'
						size={36}
						color={theme.colors.muted}
					/>
					<Text style={styles.emptyContentText}>No article content</Text>
				</View>
			)}
		</>
	);
}
