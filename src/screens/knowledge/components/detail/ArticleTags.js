import React from 'react';
import { View, Text } from 'react-native';
import styles from '../../styles/knowledgeArticleStyles';
import { getTagLabel } from '../../utils/knowledgeArticleDetailsHelpers';

export default function ArticleTags({ article }) {
	if (!Array.isArray(article.tags) || article.tags.length === 0) {
		return null;
	}

	return (
		<View style={styles.tagsSection}>
			<Text style={styles.tagsLabel}>Tags</Text>
			<View style={styles.tagsList}>
				{article.tags.map((tag, idx) => (
					<View key={idx} style={styles.tag}>
						<Text style={styles.tagText}>{getTagLabel(tag)}</Text>
					</View>
				))}
			</View>
		</View>
	);
}
