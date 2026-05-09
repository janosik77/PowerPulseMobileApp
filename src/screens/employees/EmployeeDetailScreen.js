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
import { useNavigation } from '@react-navigation/native';
import {
	EMPLOYEE_STATUS,
	EMPLOYEE_STATUS_LABELS,
	EMPLOYEE_STATUS_COLORS,
	getEnumLabel,
	getEnumColor,
} from '../../shared/utils/enums';
import { resolveMediaUrl } from '../../services/api';
import theme from '../../theme';
import { useEmployeeDetails } from './hooks/useEmployeeDetails';
import {
	formatDate,
	normalizeEmployee,
	getEmployeeFullName,
	getEmployeeInitials,
	hasEmployeeAddress,
} from './utils/employeeDetailsHelpers';
import EmployeeHeader from './components/detail/EmployeeHeader';
import EmployeeSummary from './components/detail/EmployeeSummary';
import EmployeePersonalSection from './components/detail/EmployeePersonalSection';
import EmployeeEmploymentSection from './components/detail/EmployeeEmploymentSection';
import EmployeeAddressSection from './components/detail/EmployeeAddressSection';
import EmployeeAccountSection from './components/detail/EmployeeAccountSection';
import EmployeeVacationSection from './components/detail/EmployeeVacationSection';
import AdminBar from './components/detail/AdminBar';
import styles from './styles/employeeDetailStyles';

export default function EmployeeDetailScreen() {
	const navigation = useNavigation();
	const {
		employee,
		loading,
		error,
		isPublicOnly,
		isAdmin,
		load,
		handleDelete,
	} = useEmployeeDetails();

	if (loading) {
		return (
			<View style={styles.center}>
				<ActivityIndicator size='large' color={theme.colors.accent} />
			</View>
		);
	}

	if (error || !employee) {
		return (
			<View style={styles.center}>
				<Ionicons
					name='alert-circle-outline'
					size={40}
					color={theme.colors.danger}
				/>
				<Text style={styles.errorText}>{error ?? 'Employee not found'}</Text>
				<TouchableOpacity style={styles.retryBtn} onPress={load}>
					<Text style={styles.retryText}>Retry</Text>
				</TouchableOpacity>
			</View>
		);
	}

	const { person, employment, userAccount, address } =
		normalizeEmployee(employee);
	const firstName = person.firstName ?? '';
	const lastName = person.lastName ?? '';
	const fullName = getEmployeeFullName(employee, person);
	const statusNum = employment.status ?? 0;
	const { color: statusColor, bg: statusBg } = getEnumColor(
		statusNum,
		EMPLOYEE_STATUS,
		EMPLOYEE_STATUS_COLORS,
	);
	const statusLabel = getEnumLabel(
		statusNum,
		EMPLOYEE_STATUS,
		EMPLOYEE_STATUS_LABELS,
	);
	const avatarUrl = resolveMediaUrl(person.avatarUrl);
	const initials = getEmployeeInitials(person);
	const hasAddress = hasEmployeeAddress(address);

	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.content}
				showsVerticalScrollIndicator={false}
			>
				<EmployeeHeader
					employee={employee}
					fullName={fullName}
					jobTitle={employment.jobTitle}
					statusLabel={statusLabel}
					statusColor={statusColor}
					statusBg={statusBg}
					avatarUrl={avatarUrl}
					initials={initials}
				/>

				<EmployeeSummary
					phone={person.phone}
					email={person.email ?? userAccount.email}
					department={employment.department}
					hireDate={formatDate(employment.hireDate)}
				/>

				<EmployeePersonalSection
					firstName={firstName}
					lastName={lastName}
					phone={person.phone}
					email={person.email ?? userAccount.email}
					dateOfBirth={
						person.dateOfBirth ? formatDate(person.dateOfBirth) : null
					}
				/>

				<EmployeeEmploymentSection
					jobTitle={employment.jobTitle}
					department={employment.department}
					statusLabel={statusLabel}
					hireDate={formatDate(employment.hireDate)}
					terminatedAt={
						employment.terminatedAt ? formatDate(employment.terminatedAt) : null
					}
					hourlyWage={employment.hourlyWage}
					currency={employment.currency}
					isPublicOnly={isPublicOnly}
				/>

				<EmployeeAddressSection address={address} hasAddress={hasAddress} />

				<EmployeeAccountSection
					isAdmin={isAdmin}
					isPublicOnly={isPublicOnly}
					userAccount={userAccount}
					accountNumber={employment.accountNumber}
				/>

				<EmployeeVacationSection
					isAdmin={isAdmin}
					isPublicOnly={isPublicOnly}
					vacationDaysPerYear={employment.vacationDaysPerYear}
					remainingVacationDays={employment.remainingVacationDays}
				/>
			</ScrollView>

			{isAdmin && !isPublicOnly && (
				<AdminBar
					onEdit={() =>
						navigation.navigate('EmployeeForm', { mode: 'edit', employee })
					}
					onDelete={handleDelete}
				/>
			)}
		</SafeAreaView>
	);
}
