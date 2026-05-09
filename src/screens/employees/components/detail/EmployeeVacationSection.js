import React from 'react';
import { Text } from 'react-native';
import Card from '../../../../shared/components/Card';
import styles from '../../styles/employeeDetailStyles';
import InfoItem from './InfoItem';

export default function EmployeeVacationSection({
	isAdmin,
	isPublicOnly,
	vacationDaysPerYear,
	remainingVacationDays,
}) {
	if (!isAdmin || isPublicOnly || vacationDaysPerYear == null) return null;

	return (
		<Card style={styles.sectionCard}>
			<Text style={styles.sectionTitle}>Vacation</Text>
			<InfoItem label='Days per year' value={String(vacationDaysPerYear)} />
			<InfoItem
				label='Remaining days'
				value={String(remainingVacationDays ?? 0)}
			/>
		</Card>
	);
}
