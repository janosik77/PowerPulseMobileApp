import React from 'react';
import PickerField from './PickerField';

export default function TaskProjectSection({
	needsProjectPicker,
	projectLabel,
	showProjectPicker,
	setShowProjectPicker,
	projects,
	selectedProjectId,
	setField,
}) {
	if (!needsProjectPicker) return null;

	return (
		<PickerField
			label='Projekt *'
			value={projectLabel}
			open={showProjectPicker}
			onToggle={() => setField('showProjectPicker', !showProjectPicker)}
			placeholderMuted={!selectedProjectId}
			options={projects.map((project) => ({
				key: project.id,
				value: project.id,
				label: project.name,
				active: selectedProjectId === project.id,
			}))}
			onSelect={(projectId) => {
				setField('selectedProjectId', projectId);
				setField('showProjectPicker', false);
			}}
			scrollable
			maxHeight={200}
		/>
	);
}
