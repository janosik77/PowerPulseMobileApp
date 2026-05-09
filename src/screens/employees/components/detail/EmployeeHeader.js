import React from 'react';
import { View, Text, Image } from 'react-native';
import Card from '../../../../shared/components/Card';
import styles from '../../styles/employeeDetailStyles';

export default function EmployeeHeader({
	employee,
	fullName,
	jobTitle,
	statusLabel,
	statusColor,
	statusBg,
	avatarUrl,
	initials,
}) {
	return (
		<Card style={styles.heroCard}>
			<View style={styles.heroAvatarBox}>
				{avatarUrl ? (
					<Image
						source={{ uri: avatarUrl }}
						style={styles.heroAvatarImg}
						resizeMode='cover'
					/>
				) : (
					<Text style={styles.heroInitials}>{initials}</Text>
				)}
			</View>
			<View style={styles.heroInfo}>
				<Text style={styles.heroEyebrow}>Employee #{employee.id}</Text>
				<Text style={styles.heroName}>{fullName}</Text>
				{jobTitle ? <Text style={styles.heroSubtitle}>{jobTitle}</Text> : null}
				<View
					style={[
						styles.pill,
						{ backgroundColor: statusBg, borderColor: statusColor },
					]}
				>
					<Text style={[styles.pillText, { color: statusColor }]}>
						{statusLabel}
					</Text>
				</View>
			</View>
		</Card>
	);
}
