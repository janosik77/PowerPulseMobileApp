import React from 'react';
import { View, Text, TouchableOpacity, Image, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import { resolveMediaUrl } from '../../../../services/api';
import {
	ATTACHMENT_TYPE,
	ATTACHMENT_TYPE_LABELS,
} from '../../../../shared/utils/enums';
import styles from '../../styles/projectDetailStyles';

export default function AttachmentCard({ att, canDelete, onDelete }) {
	const typeKey = ATTACHMENT_TYPE[att.attachmentType];
	const typeLabel =
		(typeKey && ATTACHMENT_TYPE_LABELS[typeKey]) ?? typeKey ?? 'File';
	const isImage =
		typeKey === 'IMAGE' || /\.(jpg|jpeg|png|gif|webp)$/i.test(att.url ?? '');
	const mediaUrl = resolveMediaUrl(att.url);

	return (
		<View style={styles.attachCard}>
			<View style={styles.attachHeader}>
				<View style={styles.noteTypeBadge}>
					<Text style={styles.noteTypeBadgeText}>{typeLabel}</Text>
				</View>
				{canDelete && (
					<TouchableOpacity
						onPress={onDelete}
						hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
					>
						<Ionicons
							name='trash-outline'
							size={16}
							color={theme.colors.danger}
						/>
					</TouchableOpacity>
				)}
			</View>
			{isImage && mediaUrl ? (
				<Image
					source={{ uri: mediaUrl }}
					style={styles.attachImage}
					resizeMode='cover'
				/>
			) : null}
			{att.caption ? (
				<Text style={styles.attachCaption}>{att.caption}</Text>
			) : null}
			{att.url ? (
				<TouchableOpacity
					style={styles.attachUrlRow}
					onPress={() => {
						if (mediaUrl) {
							Linking.openURL(mediaUrl).catch(() => null);
						}
					}}
				>
					<Ionicons name='open-outline' size={14} color={theme.colors.accent} />
					<Text style={styles.attachUrlText} numberOfLines={1}>
						{att.url}
					</Text>
				</TouchableOpacity>
			) : null}
		</View>
	);
}
