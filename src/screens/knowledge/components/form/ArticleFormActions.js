import React from 'react';
import { TouchableOpacity, ActivityIndicator, Text } from 'react-native';
import styles from '../../styles/knowledgeArticleFormStyles';

export default function ArticleFormActions({ mode, submitting, onSubmit }) {
	return (
		<TouchableOpacity
			style={[styles.submitBtn, submitting && styles.submitBtnDisabled]}
			onPress={onSubmit}
			disabled={submitting}
			activeOpacity={0.8}
		>
			{submitting ? (
				<ActivityIndicator color='#fff' />
			) : (
				<Text style={styles.submitBtnText}>
					{mode === 'edit' ? 'Save Changes' : 'Create Article'}
				</Text>
			)}
		</TouchableOpacity>
	);
}
