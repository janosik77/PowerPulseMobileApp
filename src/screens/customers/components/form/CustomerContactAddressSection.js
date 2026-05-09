import React from 'react';
import { View, Text } from 'react-native';
import Input from '../../../../shared/components/Input';
import styles from '../../styles/customerFormStyles';

export default function CustomerContactAddressSection({ values, setField }) {
	if (!values.showContactAddr) return null;

	return (
		<>
			<Text style={styles.sectionLabel}>Contact Address</Text>
			<View style={styles.row}>
				<View style={styles.flex1}>
					<Text style={styles.label}>Country</Text>
					<Input
						style={styles.input}
						value={values.cAddrCountry}
						onChangeText={(v) => setField('cAddrCountry', v)}
						placeholder='Poland'
					/>
				</View>
				<View style={styles.flex1}>
					<Text style={styles.label}>Postal Code</Text>
					<Input
						style={styles.input}
						value={values.cAddrPostalCode}
						onChangeText={(v) => setField('cAddrPostalCode', v)}
						placeholder='00-000'
					/>
				</View>
			</View>
			<Text style={styles.label}>City</Text>
			<Input
				style={styles.input}
				value={values.cAddrCity}
				onChangeText={(v) => setField('cAddrCity', v)}
				placeholder='Warsaw'
			/>
			<View style={styles.row}>
				<View style={[styles.flex1, styles.flex2]}>
					<Text style={styles.label}>Street</Text>
					<Input
						style={styles.input}
						value={values.cAddrStreet}
						onChangeText={(v) => setField('cAddrStreet', v)}
						placeholder='Example St.'
					/>
				</View>
				<View style={styles.flex1}>
					<Text style={styles.label}>Building no.</Text>
					<Input
						style={styles.input}
						value={values.cAddrBuilding}
						onChangeText={(v) => setField('cAddrBuilding', v)}
						placeholder='1A'
					/>
				</View>
				<View style={styles.flex1}>
					<Text style={styles.label}>Apt. no.</Text>
					<Input
						style={styles.input}
						value={values.cAddrApartment}
						onChangeText={(v) => setField('cAddrApartment', v)}
						placeholder='opt.'
					/>
				</View>
			</View>
		</>
	);
}
