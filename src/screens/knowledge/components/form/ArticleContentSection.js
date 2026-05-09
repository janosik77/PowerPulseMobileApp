import React from 'react';
import { Text, TextInput } from 'react-native';
import theme from '../../../../theme';
import styles from '../../styles/knowledgeArticleFormStyles';

export default function ArticleContentSection({ values, setField }) {
	return (
		<>
			<Text style={styles.sectionLabel}>Tytuł *</Text>
			<TextInput
				style={styles.input}
				value={values.title}
				onChangeText={(v) => setField('title', v)}
				placeholder='Tytuł artykułu'
				placeholderTextColor={theme.colors.muted}
			/>

			<Text style={styles.sectionLabel}>Treść *</Text>
			<TextInput
				style={[styles.input, styles.textarea]}
				value={values.content}
				onChangeText={(v) => setField('content', v)}
				placeholder='Treść artykułu...'
				placeholderTextColor={theme.colors.muted}
				multiline
				textAlignVertical='top'
			/>
		</>
	);
}
