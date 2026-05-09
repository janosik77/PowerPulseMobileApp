import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/projectDetailStyles';

export default function MaterialConsumptionCard({ item, onRestore }) {
	return (
		<View style={[styles.materialCard, styles.materialCardConsumed]}>
			<View style={styles.materialCardContent}>
				<View style={[styles.materialIcon, styles.materialIconConsumed]}>
					<Ionicons
						name='checkmark-circle-outline'
						size={18}
						color={theme.colors.muted}
					/>
				</View>
				<View style={styles.materialInfo}>
					<Text style={styles.materialName} numberOfLines={1}>
						{item.materialName ?? item.name ?? 'Material'}
					</Text>
					{item.createdAt && (
						<Text style={styles.materialSub}>
							{new Date(item.createdAt).toLocaleDateString('en-US')}
						</Text>
					)}
					<View style={styles.materialQtyRow}>
						<Text style={styles.materialQtyConsumed}>
							-{item.consumedQuantity ?? item.quantity ?? '—'}
						</Text>
						{item.unit && <Text style={styles.materialUnit}>{item.unit}</Text>}
					</View>
				</View>
				<TouchableOpacity
					style={styles.restoreBtn}
					onPress={onRestore}
					activeOpacity={0.8}
				>
					<Ionicons
						name='arrow-undo-outline'
						size={14}
						color={theme.colors.textSecondary}
					/>
					<Text style={styles.restoreBtnText}>Return</Text>
				</TouchableOpacity>
			</View>
		</View>
	);
}
