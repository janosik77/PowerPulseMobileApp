import React, { useMemo, useState } from 'react';
import {
	Modal,
	View,
	Text,
	TextInput,
	FlatList,
	TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../../theme';
import styles from '../../styles/workSessionFormStyles';

export default function PickerModal({
	visible,
	title,
	items,
	labelKey,
	onSelect,
	onClose,
}) {
	const [query, setQuery] = useState('');

	const filtered = useMemo(() => {
		if (!query) return items;
		return items.filter((i) =>
			String(i[labelKey] ?? '')
				.toLowerCase()
				.includes(query.toLowerCase()),
		);
	}, [items, labelKey, query]);

	return (
		<Modal
			visible={visible}
			animationType='slide'
			transparent
			onRequestClose={onClose}
		>
			<View style={styles.modalOverlay}>
				<View style={styles.modalSheet}>
					<View style={styles.modalHeader}>
						<Text style={styles.modalTitle}>{title}</Text>
						<TouchableOpacity onPress={onClose}>
							<Ionicons name='close' size={22} color={theme.colors.text} />
						</TouchableOpacity>
					</View>
					<TextInput
						style={styles.modalSearch}
						placeholder='Search...'
						placeholderTextColor={theme.colors.muted}
						value={query}
						onChangeText={setQuery}
						autoFocus
					/>
					<FlatList
						data={filtered}
						keyExtractor={(item, index) =>
							item.id != null ? String(item.id) : `picker-${index}`
						}
						renderItem={({ item }) => (
							<TouchableOpacity
								style={styles.modalItem}
								onPress={() => {
									onSelect(item);
									setQuery('');
									onClose();
								}}
								activeOpacity={0.7}
							>
								<Text style={styles.modalItemText}>{item[labelKey]}</Text>
							</TouchableOpacity>
						)}
						ListEmptyComponent={
							<Text style={styles.emptyText}>No results</Text>
						}
					/>
				</View>
			</View>
		</Modal>
	);
}
