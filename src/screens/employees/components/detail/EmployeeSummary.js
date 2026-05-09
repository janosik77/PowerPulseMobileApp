import React from 'react';
import { View } from 'react-native';
import styles from '../../styles/employeeDetailStyles';
import SummaryCard from './SummaryCard';

export default function EmployeeSummary({
	phone,
	email,
	department,
	hireDate,
}) {
	return (
		<View style={styles.summaryGrid}>
			<View style={styles.summaryGridRow}>
				<SummaryCard icon='call-outline' label='Phone' value={phone} />
				<SummaryCard icon='mail-outline' label='Email' value={email} />
			</View>
			<View style={styles.summaryGridRow}>
				<SummaryCard
					icon='business-outline'
					label='Department'
					value={department}
				/>
				<SummaryCard
					icon='calendar-outline'
					label='Hire date'
					value={hireDate}
				/>
			</View>
		</View>
	);
}
