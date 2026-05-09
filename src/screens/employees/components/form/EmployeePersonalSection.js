import React from 'react';
import SectionTitle from './SectionTitle';
import Field from './Field';
import StyledInput from './StyledInput';

export default function EmployeePersonalSection({ values, setField, isEdit }) {
	return (
		<>
			<SectionTitle title='Personal Information' />
			<Field label='First Name' required>
				<StyledInput
					value={values.firstName}
					onChangeText={(v) => setField('firstName', v)}
					placeholder='Jan'
					autoCapitalize='words'
				/>
			</Field>
			<Field label='Last Name' required>
				<StyledInput
					value={values.lastName}
					onChangeText={(v) => setField('lastName', v)}
					placeholder='Kowalski'
					autoCapitalize='words'
				/>
			</Field>
			<Field label='Phone' required>
				<StyledInput
					value={values.phone}
					onChangeText={(v) => setField('phone', v)}
					placeholder='+48 000 000 000'
					keyboardType='phone-pad'
				/>
			</Field>
			<Field label='Email' required>
				<StyledInput
					value={values.email}
					onChangeText={(v) => setField('email', v)}
					placeholder='jan@example.com'
					keyboardType='email-address'
				/>
			</Field>
			<Field label='Date of Birth (YYYY-MM-DD)'>
				<StyledInput
					value={values.dateOfBirth}
					onChangeText={(v) => setField('dateOfBirth', v)}
					placeholder='1990-01-15'
				/>
			</Field>
			<Field label='ID / Identifier' required={!isEdit}>
				<StyledInput
					value={values.identifierValue}
					onChangeText={(v) => setField('identifierValue', v)}
					placeholder='12345678901'
					keyboardType='numeric'
				/>
			</Field>
		</>
	);
}
