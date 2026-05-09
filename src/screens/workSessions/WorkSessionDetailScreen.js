import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import theme from '../../theme';
import {
	INVOICE_STATUS_LABELS,
	STATUS_LABELS,
} from './constants/workSessionStatusLabels';
import { formatDuration } from './utils/workSessionDetailsHelpers';
import useWorkSessionDetails from './hooks/useWorkSessionDetails';
import styles from './styles/workSessionDetailStyles';
import WorkSessionHeader from './components/detail/WorkSessionHeader';
import WorkSessionInfoSection from './components/detail/WorkSessionInfoSection';
import WorkSessionNoteSection from './components/detail/WorkSessionNoteSection';
import WorkSessionAdminBar from './components/detail/WorkSessionAdminBar';
import WorkSessionErrorState from './components/detail/WorkSessionErrorState';

export default function WorkSessionDetailScreen({ route, navigation }) {
	const {
		isAdmin,
		session,
		loading,
		error,
		canEdit,
		deleting,
		handleDelete,
		handleOpenEditScreen,
	} = useWorkSessionDetails({ route, navigation });

	if (loading) {
		return (
			<View style={styles.center}>
				<ActivityIndicator color={theme.colors.accent} size='large' />
			</View>
		);
	}

	if (error || !session) {
		return (
			<WorkSessionErrorState error={error} onBack={() => navigation.goBack()} />
		);
	}

	const status = STATUS_LABELS[session.status] ?? {
		label: 'Unknown',
		color: theme.colors.muted,
	};
	const invoiceStatus =
		INVOICE_STATUS_LABELS[session.invoiceStatus] ?? INVOICE_STATUS_LABELS[0];

	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.container}
				showsVerticalScrollIndicator={false}
			>
				<WorkSessionHeader
					status={status}
					duration={formatDuration(session.startedAt, session.endedAt)}
				/>
				<WorkSessionInfoSection
					session={session}
					invoiceStatus={invoiceStatus}
				/>
				<WorkSessionNoteSection session={session} editOpen={false} />
			</ScrollView>

			<WorkSessionAdminBar
				visible={canEdit}
				deleting={deleting}
				onEdit={handleOpenEditScreen}
				onDelete={handleDelete}
			/>
		</SafeAreaView>
	);
}
