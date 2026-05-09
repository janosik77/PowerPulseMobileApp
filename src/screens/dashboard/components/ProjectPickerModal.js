import React from 'react';
import {
	View,
	Text,
	Modal,
	TouchableOpacity,
	FlatList,
	ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import styles from '../styles/dashboardStyles';

export default function ProjectPickerModal({
	visible,
	onRequestClose,
	projectsLoading,
	projects,
	startingProjectId,
	onSelectProject,
}) {
	return (
		<Modal
			visible={visible}
			transparent
			animationType='slide'
			onRequestClose={onRequestClose}
		>
			<View style={styles.modalOverlay}>
				<View style={styles.modalSheet}>
					<View style={styles.modalHeader}>
						<Text style={styles.modalTitle}>Select Project</Text>
						<TouchableOpacity
							onPress={onRequestClose}
							style={styles.modalClose}
						>
							<Ionicons name='close' size={22} color={theme.colors.text} />
						</TouchableOpacity>
					</View>

					{projectsLoading ? (
						<View style={styles.modalLoading}>
							<ActivityIndicator color={theme.colors.accent} />
							<Text style={styles.modalLoadingText}>Loading projects...</Text>
						</View>
					) : projects.length === 0 ? (
						<View style={styles.modalEmpty}>
							<Ionicons
								name='briefcase-outline'
								size={40}
								color={theme.colors.muted}
							/>
							<Text style={styles.modalEmptyText}>No available projects</Text>
						</View>
					) : (
						<FlatList
							data={projects}
							keyExtractor={(item) => String(item.id)}
							contentContainerStyle={styles.modalList}
							renderItem={({ item }) => {
								const isStarting = startingProjectId === item.id;
								return (
									<TouchableOpacity
										style={styles.projectPickerRow}
										onPress={() => onSelectProject(item)}
										disabled={startingProjectId != null}
										activeOpacity={0.7}
									>
										<View style={styles.projectPickerIcon}>
											<Ionicons
												name='briefcase-outline'
												size={18}
												color={theme.colors.accent}
											/>
										</View>
										<View style={styles.projectPickerInfo}>
											<Text style={styles.projectPickerName} numberOfLines={1}>
												{item.name}
											</Text>
											{item.customerName && (
												<Text style={styles.projectPickerSub} numberOfLines={1}>
													{item.customerName}
												</Text>
											)}
										</View>
										{isStarting ? (
											<ActivityIndicator
												size='small'
												color={theme.colors.accent}
											/>
										) : (
											<Ionicons
												name='play-circle-outline'
												size={22}
												color={theme.colors.accent}
											/>
										)}
									</TouchableOpacity>
								);
							}}
						/>
					)}
				</View>
			</View>
		</Modal>
	);
}
