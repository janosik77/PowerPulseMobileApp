import React from 'react';
import { Text } from 'react-native';
import Card from '../../../../shared/components/Card';
import styles from '../../styles/employeeDetailStyles';
import InfoItem from './InfoItem';

export default function EmployeePersonalSection({
	firstName,
	lastName,
	phone,
	email,
	dateOfBirth,
}) {
	return (
		<Card style={styles.sectionCard}>
			<Text style={styles.sectionTitle}>Personal information</Text>
			<InfoItem label='First name' value={firstName} />
			<InfoItem label='Last name' value={lastName} />
			<InfoItem
				label='Phone'
				value={phone}
				link={phone ? `tel:${phone}` : null}
			/>
			<InfoItem
				label='Email'
				value={email}
				link={email ? `mailto:${email}` : null}
			/>
			{dateOfBirth && <InfoItem label='Date of birth' value={dateOfBirth} />}
		</Card>
	);
}
