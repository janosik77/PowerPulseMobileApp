import React from 'react';
import { View } from 'react-native';
import styles from '../styles/projectFormStyles';
import SectionTitle from './SectionTitle';
import Field from './Field';
import StyledInput from './StyledInput';

export default function ProjectAddressSection({ values, setField }) {
	return (
		<>
			<SectionTitle title='Project Address' />

			<View style={styles.row}>
				<View style={styles.flex1}>
					<Field label='Country' required>
						<StyledInput
							value={values.country}
							onChangeText={(v) => setField('country', v)}
							placeholder='Poland'
							autoCapitalize='words'
						/>
					</Field>
				</View>
				<View style={styles.flex1}>
					<Field label='Postal Code' required>
						<StyledInput
							value={values.postalCode}
							onChangeText={(v) => setField('postalCode', v)}
							placeholder='00-000'
							autoCapitalize='none'
						/>
					</Field>
				</View>
			</View>

			<Field label='City' required>
				<StyledInput
					value={values.city}
					onChangeText={(v) => setField('city', v)}
					placeholder='City'
					autoCapitalize='words'
				/>
			</Field>

			<View style={styles.row}>
				<View style={styles.streetCol}>
					<Field label='Street' required>
						<StyledInput
							value={values.street}
							onChangeText={(v) => setField('street', v)}
							placeholder='Street name'
							autoCapitalize='words'
						/>
					</Field>
				</View>
				<View style={styles.flex1}>
					<Field label='Building No.' required>
						<StyledInput
							value={values.buildingNumber}
							onChangeText={(v) => setField('buildingNumber', v)}
							placeholder='1A'
							autoCapitalize='characters'
						/>
					</Field>
				</View>
				<View style={styles.flex1}>
					<Field label='Apartment No.'>
						<StyledInput
							value={values.apartmentNumber}
							onChangeText={(v) => setField('apartmentNumber', v)}
							placeholder='optional'
							autoCapitalize='characters'
						/>
					</Field>
				</View>
			</View>
		</>
	);
}
