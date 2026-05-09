import React from 'react';
import { Text } from 'react-native';
import SectionTitle from './SectionTitle';
import Field from './Field';
import StatusPicker from './StatusPicker';
import styles from '../../styles/vehicleFormStyles';

export default function VehicleStatusSection({
	value,
	onChange,
	hasActiveAssignment,
}) {
	return (
		<>
			<SectionTitle title='Status' />
			{hasActiveAssignment ? (
				<Text style={styles.assignedNote}>
					Vehicle is currently assigned. Status can be changed after return.
				</Text>
			) : (
				<Field label='Vehicle Status'>
					<StatusPicker value={value} onChange={onChange} />
				</Field>
			)}
		</>
	);
}
