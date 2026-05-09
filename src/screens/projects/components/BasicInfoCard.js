import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../../theme';
import styles from '../styles/projectDetailStyles';
import InfoRow from './InfoRow';

export default function BasicInfoCard({ project, addressLabel }) {
	const [open, setOpen] = useState(false);

	const hasProject =
		project.id ||
		project.responsibleEmployeeName ||
		project.startDate ||
		project.endDate;
	const hasContact =
		project.contactPersonFullName ||
		project.contactPersonEmail ||
		project.contactPersonPhone;
	const hasAdditional =
		project.description || addressLabel || project.itsNumber;

	if (!hasProject && !hasContact && !hasAdditional) return null;

	return (
		<View style={styles.basicInfoCard}>
			<TouchableOpacity
				style={styles.basicInfoHeader}
				onPress={() => setOpen((v) => !v)}
				activeOpacity={0.7}
			>
				<Text style={styles.basicInfoTitle}>Basic information</Text>
				<Ionicons
					name={open ? 'chevron-up' : 'chevron-down'}
					size={18}
					color={theme.colors.muted}
				/>
			</TouchableOpacity>

			{open && (
				<View style={styles.basicInfoBody}>
					{hasProject && (
						<>
							<Text style={styles.basicInfoSectionLabel}>Project</Text>
							{project.id != null && (
								<InfoRow label='Project ID' value={String(project.id)} />
							)}
							{project.responsibleEmployeeName && (
								<InfoRow
									label='Responsible'
									value={project.responsibleEmployeeName}
								/>
							)}
							{project.startDate && (
								<InfoRow
									label='Start date'
									value={new Date(project.startDate).toLocaleDateString(
										'en-GB',
									)}
								/>
							)}
							{project.endDate && (
								<InfoRow
									label='End date'
									value={new Date(project.endDate).toLocaleDateString('en-GB')}
								/>
							)}
						</>
					)}

					{hasContact && (
						<>
							<Text
								style={[
									styles.basicInfoSectionLabel,
									hasProject && styles.basicInfoSectionLabelSpaced,
								]}
							>
								Customer contact
							</Text>
							{project.contactPersonFullName && (
								<InfoRow
									label='Contact person'
									value={project.contactPersonFullName}
								/>
							)}
							{project.contactPersonEmail && (
								<InfoRow label='Email' value={project.contactPersonEmail} />
							)}
							{project.contactPersonPhone && (
								<InfoRow label='Phone' value={project.contactPersonPhone} />
							)}
						</>
					)}

					{hasAdditional && (
						<>
							<Text
								style={[
									styles.basicInfoSectionLabel,
									(hasProject || hasContact) &&
										styles.basicInfoSectionLabelSpaced,
								]}
							>
								Additional information
							</Text>
							{project.description && (
								<InfoRow
									label='Description'
									value={project.description}
									multiline
								/>
							)}
							{addressLabel && <InfoRow label='Address' value={addressLabel} />}
							{project.itsNumber != null && (
								<InfoRow label='ITS number' value={String(project.itsNumber)} />
							)}
						</>
					)}
				</View>
			)}
		</View>
	);
}
