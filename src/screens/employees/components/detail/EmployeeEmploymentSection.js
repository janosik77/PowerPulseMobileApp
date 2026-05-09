import React from 'react';
import { Text } from 'react-native';
import Card from '../../../../shared/components/Card';
import styles from '../../styles/employeeDetailStyles';
import InfoItem from './InfoItem';

export default function EmployeeEmploymentSection({
	jobTitle,
	department,
	statusLabel,
	hireDate,
	terminatedAt,
	hourlyWage,
	currency,
	isPublicOnly,
}) {
	return (
		<Card style={styles.sectionCard}>
			<Text style={styles.sectionTitle}>Employment information</Text>
			<InfoItem label='Job title' value={jobTitle} />
			<InfoItem label='Department' value={department} />
			<InfoItem label='Status' value={statusLabel} />
			<InfoItem label='Hire date' value={hireDate} />
			{terminatedAt && <InfoItem label='Terminated at' value={terminatedAt} />}
			{hourlyWage != null && !isPublicOnly && (
				<InfoItem
					label='Hourly wage'
					value={`${hourlyWage} ${currency ?? 'PLN'}`}
				/>
			)}
		</Card>
	);
}
