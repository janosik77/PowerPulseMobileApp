import React from 'react';
import { TextInput } from 'react-native';
import SectionTitle from './SectionTitle';
import Field from './Field';
import StyledInput from './StyledInput';
import styles from '../../styles/vehicleFormStyles';

export default function VehicleDetailsSection({ values, setField }) {
	return (
		<>
			<SectionTitle title='Vehicle Details' />
			<Field label='Plate Number' required>
				<StyledInput
					value={values.plateNumber}
					onChangeText={(text) => setField('plateNumber', text)}
					placeholder='WA 12345'
				/>
			</Field>
			<Field label='VIN'>
				<StyledInput
					value={values.vin}
					onChangeText={(text) => setField('vin', text)}
					placeholder='np. WBA1A2...'
					autoCapitalize='characters'
				/>
			</Field>
			<Field label='Make' required>
				<StyledInput
					value={values.make}
					onChangeText={(text) => setField('make', text)}
					placeholder='np. Toyota'
					autoCapitalize='words'
				/>
			</Field>
			<Field label='Model' required>
				<StyledInput
					value={values.model}
					onChangeText={(text) => setField('model', text)}
					placeholder='np. Hilux'
					autoCapitalize='words'
				/>
			</Field>
			<Field label='Year of Production'>
				<StyledInput
					value={values.year}
					onChangeText={(text) => setField('year', text)}
					placeholder='2022'
					keyboardType='numeric'
					autoCapitalize='none'
				/>
			</Field>
			<Field label='Description / note'>
				<TextInput
					style={[styles.input, styles.textArea]}
					value={values.caption}
					onChangeText={(text) => setField('caption', text)}
					placeholder='Opcjonalny opis...'
					placeholderTextColor='#8b93a7'
					multiline
					numberOfLines={3}
					textAlignVertical='top'
					autoCapitalize='sentences'
				/>
			</Field>
		</>
	);
}
