import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
	ActivityIndicator,
	ScrollView,
	Text,
	TouchableOpacity,
	View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import theme from '../../theme';
import { useCustomerDetails } from './hooks/useCustomerDetails';
import CustomerHeader from './components/detail/CustomerHeader';
import CustomerSummary from './components/detail/CustomerSummary';
import CustomerAddressSection from './components/detail/CustomerAddressSection';
import CustomerContactSection from './components/detail/CustomerContactSection';
import CustomerProjectsSection from './components/detail/CustomerProjectsSection';
import AdminBar from './components/detail/AdminBar';
import styles from './styles/customerDetailStyles';

// ─── Main screen ──────────────────────────────────────────────────────────────
export default function CustomerDetailScreen() {
	const route = useRoute();
	const navigation = useNavigation();
	const { id } = route.params || {};
	const { customer, loading, error, isAdmin, loadData, handleDelete } =
		useCustomerDetails({ id, navigation });

	// ── states ────────────────────────────────────────────────────────────────
	if (loading) {
		return (
			<View style={styles.center}>
				<ActivityIndicator size='large' color={theme.colors.accent} />
			</View>
		);
	}

	if (error) {
		return (
			<View style={styles.center}>
				<Ionicons
					name='alert-circle-outline'
					size={40}
					color={theme.colors.danger}
				/>
				<Text style={styles.errorText}>{error}</Text>
				<TouchableOpacity style={styles.retryBtn} onPress={loadData}>
					<Text style={styles.retryText}>Retry</Text>
				</TouchableOpacity>
			</View>
		);
	}

	if (!customer) {
		return (
			<View style={styles.center}>
				<Text style={styles.emptyText}>No customer data.</Text>
			</View>
		);
	}

	const { address, contactPerson, projects = [] } = customer;

	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.content}
				showsVerticalScrollIndicator={false}
			>
				<CustomerHeader customer={customer} />
				<CustomerSummary customer={customer} projectsCount={projects.length} />
				<CustomerAddressSection address={address} />
				<CustomerContactSection contactPerson={contactPerson} />
				<CustomerProjectsSection projects={projects} />
			</ScrollView>

			{isAdmin && (
				<AdminBar
					onEdit={() =>
						navigation.navigate('CustomerForm', { mode: 'edit', customer })
					}
					onDelete={handleDelete}
				/>
			)}
		</SafeAreaView>
	);
}
