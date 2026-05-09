import React from 'react';
import PickerField from './PickerField';

export default function ArticleMetaSection({
	values,
	setField,
	categories,
	statusOptions,
	selectedStatusLabel,
	selectedCategoryLabel,
	toggleStatusPicker,
	toggleCategoryPicker,
}) {
	return (
		<>
			<PickerField
				label='Status publikacji'
				value={selectedStatusLabel}
				open={values.showStatusPicker}
				onToggle={toggleStatusPicker}
				onClose={() => setField('showStatusPicker', false)}
				options={statusOptions.map((s) => ({
					key: s.value,
					value: s.value,
					label: s.label,
					active: s.value === values.status,
				}))}
				onSelect={(v) => setField('status', v)}
			/>

			{categories.length > 0 && (
				<PickerField
					label='Kategoria'
					value={selectedCategoryLabel}
					open={values.showCategoryPicker}
					onToggle={toggleCategoryPicker}
					onClose={() => setField('showCategoryPicker', false)}
					options={[
						{
							key: 'none',
							value: null,
							label: 'No category',
							active: values.categoryId === null,
						},
						...categories.map((cat) => ({
							key: cat.id,
							value: cat.id,
							label: cat.name,
							active: cat.id === values.categoryId,
						})),
					]}
					onSelect={(v) => setField('categoryId', v)}
				/>
			)}
		</>
	);
}
