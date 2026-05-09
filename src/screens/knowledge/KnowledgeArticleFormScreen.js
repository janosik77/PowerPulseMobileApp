import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useKnowledgeArticleForm } from './hooks/useKnowledgeArticleForm';
import { PUBLISH_STATUSES } from './constants/publishStatusOptions';
import ArticleContentSection from './components/form/ArticleContentSection';
import ArticleMetaSection from './components/form/ArticleMetaSection';
import ArticleFormActions from './components/form/ArticleFormActions';
import styles from './styles/knowledgeArticleFormStyles';

export default function KnowledgeArticleFormScreen() {
	const route = useRoute();
	const navigation = useNavigation();
	const {
		mode,
		values,
		setField,
		categories,
		submitting,
		selectedStatusLabel,
		selectedCategoryLabel,
		toggleStatusPicker,
		toggleCategoryPicker,
		handleSubmit,
	} = useKnowledgeArticleForm(route, navigation);

	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.content}
				keyboardShouldPersistTaps='handled'
			>
				<ArticleContentSection values={values} setField={setField} />

				<ArticleMetaSection
					values={values}
					setField={setField}
					categories={categories}
					statusOptions={PUBLISH_STATUSES}
					selectedStatusLabel={selectedStatusLabel}
					selectedCategoryLabel={selectedCategoryLabel}
					toggleStatusPicker={toggleStatusPicker}
					toggleCategoryPicker={toggleCategoryPicker}
				/>

				<ArticleFormActions
					mode={mode}
					submitting={submitting}
					onSubmit={handleSubmit}
				/>
			</ScrollView>
		</SafeAreaView>
	);
}
