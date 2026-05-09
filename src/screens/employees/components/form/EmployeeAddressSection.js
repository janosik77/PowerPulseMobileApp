import React from 'react';
import SectionTitle from './SectionTitle';
import Field from './Field';
import StyledInput from './StyledInput';

export default function EmployeeAddressSection({ values, setField }) {
	return (
		<>
			<SectionTitle title='Address' />
			<Field label='Country' required>
				<StyledInput
					value={values.country}
					onChangeText={(v) => setField('country', v)}
					placeholder='Poland'
					autoCapitalize='words'
				/>
			</Field>
			<Field label='Postal Code' required>
				<StyledInput
					value={values.postalCode}
					onChangeText={(v) => setField('postalCode', v)}
					placeholder='00-000'
				/>
			</Field>
			<Field label='City' required>
				<StyledInput
					value={values.city}
					onChangeText={(v) => setField('city', v)}
					placeholder='Warsaw'
					autoCapitalize='words'
				/>
			</Field>
			<Field label='Street' required>
				<StyledInput
					value={values.street}
					onChangeText={(v) => setField('street', v)}
					placeholder='123 Main St'
					autoCapitalize='words'
				/>
			</Field>
			<Field label='Building Number' required>
				<StyledInput
					value={values.buildingNumber}
					onChangeText={(v) => setField('buildingNumber', v)}
					placeholder='1A'
				/>
			</Field>
			<Field label='Apartment'>
				<StyledInput
					value={values.apartmentNumber}
					onChangeText={(v) => setField('apartmentNumber', v)}
					placeholder='5'
				/>
			</Field>
		</>
	);
}
