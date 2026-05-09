import React from 'react';
import { Text } from 'react-native';
import Card from '../../../../shared/components/Card';
import styles from '../../styles/employeeDetailStyles';
import InfoItem from './InfoItem';

export default function EmployeeAddressSection({ address, hasAddress }) {
	if (!hasAddress) return null;

	return (
		<Card style={styles.sectionCard}>
			<Text style={styles.sectionTitle}>Address</Text>
			<InfoItem
				label='Street'
				value={[
					address.street,
					address.buildingNumber,
					address.apartmentNumber ? `/ ${address.apartmentNumber}` : '',
				]
					.filter(Boolean)
					.join(' ')}
			/>
			{address.city && <InfoItem label='City' value={address.city} />}
			{address.postalCode && (
				<InfoItem label='Postal code' value={address.postalCode} />
			)}
			{address.country && <InfoItem label='Country' value={address.country} />}
		</Card>
	);
}
