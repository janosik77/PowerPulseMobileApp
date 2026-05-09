import React from 'react';
import { View } from 'react-native';
import { formatDate } from '../../utils/customerDetailsHelpers';
import SummaryCard from './SummaryCard';
import styles from '../../styles/customerDetailStyles';

export default function CustomerSummary({ customer, projectsCount }) {
	return (
		<View style={styles.summaryGrid}>
			<View style={styles.summaryGridRow}>
				<SummaryCard
					icon='call-outline'
					label='Phone'
					value={customer.phoneNumber}
				/>
				<SummaryCard
					icon='receipt-outline'
					label='Tax ID'
					value={customer.taxId}
				/>
			</View>
			<View style={styles.summaryGridRow}>
				<SummaryCard
					icon='briefcase-outline'
					label='Projects'
					value={String(projectsCount)}
				/>
				<SummaryCard
					icon='calendar-outline'
					label='Since'
					value={formatDate(customer.createdAt)}
				/>
			</View>
		</View>
	);
}
