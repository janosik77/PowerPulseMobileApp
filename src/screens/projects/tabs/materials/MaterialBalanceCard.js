import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/projectDetailStyles';

export default function MaterialBalanceCard({ item, onConsume, onReturn }) {
	return (
		<View style={styles.materialCard}>
			<View style={styles.materialCardContent}>
				<View style={styles.materialIcon}>
					<Ionicons name='cube-outline' size={18} color={theme.colors.accent} />
				</View>
				<View style={styles.materialInfo}>
					<Text style={styles.materialName} numberOfLines={1}>
						{item.materialName ?? item.name ?? 'Material'}
					</Text>
					{item.manufacturer && (
						<Text style={styles.materialSub} numberOfLines={1}>
							{item.manufacturer}
						</Text>
					)}
					<View style={styles.materialQtyRow}>
						<Text style={styles.materialQty}>
							{item.availableQuantity ?? item.quantity ?? '—'}
						</Text>
						{item.unit && <Text style={styles.materialUnit}>{item.unit}</Text>}
					</View>
				</View>
				<View style={styles.materialActions}>
					<TouchableOpacity
						style={styles.consumeBtn}
						onPress={onConsume}
						activeOpacity={0.8}
					>
						<Ionicons name='remove-circle-outline' size={14} color='#fff' />
						<Text style={styles.consumeBtnText}>Consume</Text>
					</TouchableOpacity>
					<TouchableOpacity
						style={styles.restoreBtn}
						onPress={onReturn}
						activeOpacity={0.8}
					>
						<Ionicons
							name='return-up-back-outline'
							size={14}
							color={theme.colors.text}
						/>
						<Text style={styles.restoreBtnText}>Return</Text>
					</TouchableOpacity>
				</View>
			</View>
		</View>
	);
}
