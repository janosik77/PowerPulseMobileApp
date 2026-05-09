import React from 'react';
import SectionTitle from './SectionTitle';
import Field from './Field';
import StyledInput from './StyledInput';

export default function VehicleMileageSection({ values, setField }) {
	return (
		<>
			<SectionTitle title='Mileage & Service' />
			<Field label='Current Mileage (km)'>
				<StyledInput
					value={values.currentMileage}
					onChangeText={(text) => setField('currentMileage', text)}
					placeholder='125000'
					keyboardType='numeric'
					autoCapitalize='none'
				/>
			</Field>
			<Field label='Last Service Date (YYYY-MM-DD)'>
				<StyledInput
					value={values.lastServiceAt}
					onChangeText={(text) => setField('lastServiceAt', text)}
					placeholder='2024-06-01'
					autoCapitalize='none'
				/>
			</Field>
			<Field label='Last Service Mileage (km)'>
				<StyledInput
					value={values.lastServiceMileage}
					onChangeText={(text) => setField('lastServiceMileage', text)}
					placeholder='120000'
					keyboardType='numeric'
					autoCapitalize='none'
				/>
			</Field>
		</>
	);
}
