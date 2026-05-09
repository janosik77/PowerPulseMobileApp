import React from 'react';
import { Text } from 'react-native';
import Card from '../../../../shared/components/Card';
import { formatAddress } from '../../utils/customerDetailsHelpers';
import InfoItem from './InfoItem';
import styles from '../../styles/customerDetailStyles';

export default function CustomerAddressSection({ address }) {
	const addressLines = formatAddress(address);

	return (
		<Card style={styles.sectionCard}>
			<Text style={styles.sectionTitle}>Company address</Text>
			{addressLines && addressLines.length > 0 ? (
				<>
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
					<InfoItem label='City' value={address.city} />
					<InfoItem label='Postal code' value={address.postalCode} />
					<InfoItem label='Country' value={address.country} />
				</>
			) : (
				<Text style={styles.emptyText}>No address on record.</Text>
			)}
		</Card>
	);
}
