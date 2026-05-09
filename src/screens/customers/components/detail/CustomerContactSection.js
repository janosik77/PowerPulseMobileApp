import React from 'react';
import { View, Text, Image } from 'react-native';
import Card from '../../../../shared/components/Card';
import {
	formatAddress,
	resolveMediaUrl,
} from '../../utils/customerDetailsHelpers';
import InfoItem from './InfoItem';
import styles from '../../styles/customerDetailStyles';

export default function CustomerContactSection({ contactPerson }) {
	const contactAddressLines = formatAddress(contactPerson?.address);
	const initials =
		(
			(contactPerson?.firstName?.[0] ?? '') +
			(contactPerson?.lastName?.[0] ?? '')
		).toUpperCase() || '?';
	const contactAvatarUrl = resolveMediaUrl(contactPerson?.avatarUrl);

	return (
		<Card style={styles.sectionCard}>
			<Text style={styles.sectionTitle}>Contact person</Text>
			{contactPerson ? (
				<>
					<View style={styles.contactHeader}>
						{contactAvatarUrl ? (
							<Image
								source={{ uri: contactAvatarUrl }}
								style={styles.contactAvatarImg}
								resizeMode='cover'
							/>
						) : (
							<View style={styles.initialsBox}>
								<Text style={styles.initialsText}>{initials}</Text>
							</View>
						)}
						<Text style={styles.contactName}>
							{contactPerson.firstName} {contactPerson.lastName}
						</Text>
					</View>
					<InfoItem
						label='Email'
						value={contactPerson.email}
						link={contactPerson.email ? `mailto:${contactPerson.email}` : null}
					/>
					<InfoItem
						label='Phone'
						value={contactPerson.phone}
						link={contactPerson.phone ? `tel:${contactPerson.phone}` : null}
					/>
					{contactAddressLines && contactAddressLines.length > 0 && (
						<InfoItem label='Address' value={contactAddressLines.join(', ')} />
					)}
				</>
			) : (
				<Text style={styles.emptyText}>No contact person on record.</Text>
			)}
		</Card>
	);
}
