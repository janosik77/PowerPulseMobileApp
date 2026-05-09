import React, { useState, useEffect, useCallback } from 'react';
import {
	View,
	Text,
	TouchableOpacity,
	ActivityIndicator,
	Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import {
	fetchProjectBalanceAPI,
	fetchProjectConsumptionAPI,
	createMaterialMovementAPI,
	MOVEMENT_TYPE_CONSUME,
	MOVEMENT_TYPE_RESTORE,
	MOVEMENT_TYPE_RETURN_STORAGE,
} from '../../../../services/materialService';
import styles from '../../styles/projectDetailStyles';
import EmptyTabState from '../../components/EmptyTabState';
import MaterialBalanceCard from './MaterialBalanceCard';
import MaterialConsumptionCard from './MaterialConsumptionCard';
import MaterialMovementModal from './MaterialMovementModal';

const MAT_SEGMENTS = ['Available', 'Consumed'];

export default function ProjectMaterialsTab({ projectId, userId }) {
	const [segment, setSegment] = useState(0);
	const [balance, setBalance] = useState([]);
	const [consumption, setConsumption] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const [movementModal, setMovementModal] = useState(null);
	const [movQty, setMovQty] = useState('');
	const [movNote, setMovNote] = useState('');
	const [saving, setSaving] = useState(false);

	const load = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const [bal, cons] = await Promise.all([
				fetchProjectBalanceAPI(projectId),
				fetchProjectConsumptionAPI(projectId),
			]);
			setBalance(Array.isArray(bal) ? bal : []);
			setConsumption(Array.isArray(cons) ? cons : []);
		} catch (e) {
			setError(e.message);
		} finally {
			setLoading(false);
		}
	}, [projectId]);

	useEffect(() => {
		load();
	}, [load]);

	const openConsume = (item) => {
		setMovementModal({ item, mode: 'consume' });
		setMovQty('');
		setMovNote('');
	};

	const openRestore = (item) => {
		setMovementModal({ item, mode: 'restore' });
		setMovQty('');
		setMovNote('');
	};

	const openReturnStorage = (item) => {
		setMovementModal({ item, mode: 'return_storage' });
		setMovQty('');
		setMovNote('');
	};

	const handleSubmit = async () => {
		const qty = parseFloat(movQty);
		if (!qty || qty <= 0) {
			Alert.alert('Error', 'Please enter a valid quantity.');
			return;
		}
		const { item, mode } = movementModal;
		setSaving(true);
		try {
			const movementType =
				mode === 'consume'
					? MOVEMENT_TYPE_CONSUME
					: mode === 'return_storage'
						? MOVEMENT_TYPE_RETURN_STORAGE
						: MOVEMENT_TYPE_RESTORE;

			await createMaterialMovementAPI(
				{
					materialId: item.materialId,
					movementType,
					projectId: Number(projectId),
					quantity: qty,
					unit: item.unit || null,
					note: movNote || null,
				},
				userId,
			);
			setMovementModal(null);
			await load();
		} catch (e) {
			Alert.alert('Error', e.message || 'Failed to save movement.');
		} finally {
			setSaving(false);
		}
	};

	if (loading) {
		return (
			<View style={styles.tabCenter}>
				<ActivityIndicator color={theme.colors.accent} />
			</View>
		);
	}

	if (error) {
		return (
			<View style={styles.tabCenter}>
				<Ionicons
					name='alert-circle-outline'
					size={36}
					color={theme.colors.danger}
				/>
				<Text style={styles.tabErrorText}>{error}</Text>
				<TouchableOpacity style={styles.retryBtn} onPress={load}>
					<Text style={styles.retryText}>Try again</Text>
				</TouchableOpacity>
			</View>
		);
	}

	return (
		<View>
			<View style={styles.segmentRow}>
				{MAT_SEGMENTS.map((label, idx) => (
					<TouchableOpacity
						key={idx}
						style={[
							styles.segmentBtn,
							segment === idx && styles.segmentBtnActive,
						]}
						onPress={() => setSegment(idx)}
					>
						<Text
							style={[
								styles.segmentText,
								segment === idx && styles.segmentTextActive,
							]}
						>
							{label}
						</Text>
					</TouchableOpacity>
				))}
			</View>

			{segment === 0 &&
				(balance.length === 0 ? (
					<EmptyTabState
						icon='cube-outline'
						text='No materials assigned to this project'
					/>
				) : (
					balance.map((item) => (
						<MaterialBalanceCard
							key={item.materialId}
							item={item}
							onConsume={() => openConsume(item)}
							onReturn={() => openReturnStorage(item)}
						/>
					))
				))}

			{segment === 1 &&
				(consumption.length === 0 ? (
					<EmptyTabState icon='cube-outline' text='No consumption history' />
				) : (
					consumption.map((item, idx) => (
						<MaterialConsumptionCard
							key={`${item.materialId}-${idx}`}
							item={item}
							onRestore={() => openRestore(item)}
						/>
					))
				))}

			<MaterialMovementModal
				movementModal={movementModal}
				saving={saving}
				movQty={movQty}
				setMovQty={setMovQty}
				movNote={movNote}
				setMovNote={setMovNote}
				onClose={() => setMovementModal(null)}
				onSubmit={handleSubmit}
			/>
		</View>
	);
}
