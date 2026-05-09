import React, { useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import {
	EMPLOYEE_STATUS,
	EMPLOYEE_STATUS_LABELS,
	EMPLOYEE_STATUS_COLORS,
	getEnumLabel,
	getEnumColor,
} from '../../../../shared/utils/enums';
import { resolveMediaUrl } from '../../../../services/api';
import theme from '../../../../theme';
import styles from '../../styles/employeesScreenStyles';
import {
	getEmployeeDepartment,
	getEmployeeFullName,
	getEmployeeInitials,
	getEmployeeJobTitle,
	getEmployeeStatus,
} from '../../utils/employeesListHelpers';

export default function EmployeeCard({ employee, onPress }) {
	const [imgError, setImgError] = useState(false);
	const fullName = getEmployeeFullName(employee);
	const jobTitle = getEmployeeJobTitle(employee);
	const department = getEmployeeDepartment(employee);
	const statusNum = getEmployeeStatus(employee);
	const avatarUrl = resolveMediaUrl(
		employee.person?.avatarUrl ?? employee.avatarUrl,
	);
	const initials = getEmployeeInitials(employee);
	const { color, bg } = getEnumColor(
		statusNum,
		EMPLOYEE_STATUS,
		EMPLOYEE_STATUS_COLORS,
	);
	const statusLabel = getEnumLabel(
		statusNum,
		EMPLOYEE_STATUS,
		EMPLOYEE_STATUS_LABELS,
	);

	return (
		<TouchableOpacity
			style={styles.card}
			onPress={onPress}
			activeOpacity={0.75}
		>
			<View style={[styles.avatarBox, { backgroundColor: theme.colors.brand }]}>
				{avatarUrl && !imgError ? (
					<Image
						source={{ uri: avatarUrl }}
						style={styles.avatarImg}
						resizeMode='cover'
						onError={() => setImgError(true)}
					/>
				) : (
					<Text style={styles.avatarText}>{initials}</Text>
				)}
			</View>

			<View style={styles.cardInfo}>
				<Text style={styles.cardName}>{fullName}</Text>
				{jobTitle ? <Text style={styles.cardSub}>{jobTitle}</Text> : null}
				{department ? <Text style={styles.cardDept}>{department}</Text> : null}
			</View>

			<View
				style={[styles.statusPill, { backgroundColor: bg, borderColor: color }]}
			>
				<Text style={[styles.statusText, { color }]}>{statusLabel}</Text>
			</View>
		</TouchableOpacity>
	);
}
