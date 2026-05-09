import React from 'react';
import { Text } from 'react-native';
import Card from '../../../../shared/components/Card';
import styles from '../../styles/employeeDetailStyles';
import InfoItem from './InfoItem';

export default function EmployeeAccountSection({
	isAdmin,
	isPublicOnly,
	userAccount,
	accountNumber,
}) {
	if (!isAdmin || isPublicOnly) return null;

	return (
		<Card style={styles.sectionCard}>
			<Text style={styles.sectionTitle}>Account details</Text>
			<InfoItem label='Login' value={userAccount.login} />
			<InfoItem
				label='Account state'
				value={userAccount.isActive === false ? 'Inactive' : 'Active'}
			/>
			{accountNumber && (
				<InfoItem label='Account number' value={accountNumber} />
			)}
		</Card>
	);
}
