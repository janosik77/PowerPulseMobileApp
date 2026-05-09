import React from 'react';
import { View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../../../../shared/components/Card';
import theme from '../../../../theme';
import {
	CUSTOMER_STATUS,
	CUSTOMER_STATUS_LABELS,
	CUSTOMER_STATUS_COLORS,
} from '../../../../shared/utils/enums';
import { resolveMediaUrl } from '../../utils/customerDetailsHelpers';
import StatusPill from './StatusPill';
import styles from '../../styles/customerDetailStyles';

export default function CustomerHeader({ customer }) {
	const companyAvatarUrl = resolveMediaUrl(customer.avatarUrl);

	return (
		<Card style={styles.heroCard}>
			<View style={styles.heroAvatarBox}>
				{companyAvatarUrl ? (
					<Image
						source={{ uri: companyAvatarUrl }}
						style={styles.heroAvatarImg}
						resizeMode='cover'
					/>
				) : (
					<Ionicons name='business' size={32} color={theme.colors.accent} />
				)}
			</View>
			<View style={styles.heroInfo}>
				<Text style={styles.heroEyebrow}>Customer #{customer.id}</Text>
				<Text style={styles.heroName}>{customer.companyName}</Text>
				<StatusPill
					statusNum={customer.status}
					statusMap={CUSTOMER_STATUS}
					labelMap={CUSTOMER_STATUS_LABELS}
					colorMap={CUSTOMER_STATUS_COLORS}
				/>
			</View>
		</Card>
	);
}
