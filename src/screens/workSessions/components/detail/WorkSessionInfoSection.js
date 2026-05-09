import React from 'react';
import { View } from 'react-native';
import InfoRow from './InfoRow';
import {
	formatDateTime,
	getSessionEmployeeName,
	getSessionProjectName,
} from '../../utils/workSessionDetailsHelpers';
import styles from '../../styles/workSessionDetailStyles';

export default function WorkSessionInfoSection({ session, invoiceStatus }) {
	return (
		<View style={styles.infoSection}>
			<InfoRow
				icon='briefcase-outline'
				label='Project'
				value={getSessionProjectName(session)}
			/>
			<InfoRow
				icon='person-outline'
				label='Employee'
				value={getSessionEmployeeName(session)}
			/>
			<InfoRow
				icon='play-circle-outline'
				label='Start'
				value={formatDateTime(session.startedAt)}
			/>
			<InfoRow
				icon='stop-circle-outline'
				label='End'
				value={formatDateTime(session.endedAt)}
			/>
			<InfoRow
				icon='receipt-outline'
				label='Faktura'
				value={invoiceStatus.label}
				valueColor={invoiceStatus.color}
			/>
		</View>
	);
}
