import React from 'react';
import { View, Text } from 'react-native';
import Input from '../../../../shared/components/Input';
import styles from '../../styles/customerFormStyles';

export default function CustomerCompanyAddressSection({ values, setField }) {
	return (
		<>
			<Text style={styles.sectionLabel}>Company Address</Text>

			<View style={styles.row}>
				<View style={styles.flex1}>
					<Text style={styles.label}>Country *</Text>
					<Input
						style={styles.input}
						value={values.addrCountry}
						onChangeText={(v) => setField('addrCountry', v)}
						placeholder='Poland'
					/>
				</View>
				<View style={styles.flex1}>
					<Text style={styles.label}>Postal Code *</Text>
					<Input
						style={styles.input}
						value={values.addrPostalCode}
						onChangeText={(v) => setField('addrPostalCode', v)}
						placeholder='00-000'
					/>
				</View>
			</View>

			<Text style={styles.label}>City *</Text>
			<Input
				style={styles.input}
				value={values.addrCity}
				onChangeText={(v) => setField('addrCity', v)}
				placeholder='Warsaw'
			/>

			<View style={styles.row}>
				<View style={[styles.flex1, styles.flex2]}>
					<Text style={styles.label}>Street *</Text>
					<Input
						style={styles.input}
						value={values.addrStreet}
						onChangeText={(v) => setField('addrStreet', v)}
						placeholder='ul. Przykładowa'
					/>
				</View>
				<View style={styles.flex1}>
					<Text style={styles.label}>Building no. *</Text>
					<Input
						style={styles.input}
						value={values.addrBuilding}
						onChangeText={(v) => setField('addrBuilding', v)}
						placeholder='1A'
					/>
				</View>
				<View style={styles.flex1}>
					<Text style={styles.label}>Apartment no.</Text>
					<Input
						style={styles.input}
						value={values.addrApartment}
						onChangeText={(v) => setField('addrApartment', v)}
						placeholder='opt.'
					/>
				</View>
			</View>
		</>
	);
}
