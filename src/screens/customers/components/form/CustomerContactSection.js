import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Input from '../../../../shared/components/Input';
import theme from '../../../../theme';
import CustomerImagePicker from './CustomerImagePicker';
import styles from '../../styles/customerFormStyles';

export default function CustomerContactSection({
	values,
	setField,
	contactPreview,
	pickContactImage,
	removeContactImage,
}) {
	return (
		<>
			<Text style={styles.sectionLabel}>Contact person</Text>

			<CustomerImagePicker
				preview={contactPreview}
				placeholderText='Add photo'
				onPick={pickContactImage}
				onRemove={removeContactImage}
			/>

			<View style={styles.row}>
				<View style={styles.flex1}>
					<Text style={styles.label}>First name *</Text>
					<Input
						style={styles.input}
						value={values.contactFirstName}
						onChangeText={(v) => setField('contactFirstName', v)}
					/>
				</View>
				<View style={styles.flex1}>
					<Text style={styles.label}>Last name *</Text>
					<Input
						style={styles.input}
						value={values.contactLastName}
						onChangeText={(v) => setField('contactLastName', v)}
					/>
				</View>
			</View>

			<Text style={styles.label}>Email *</Text>
			<Input
				style={styles.input}
				value={values.contactEmail}
				onChangeText={(v) => setField('contactEmail', v)}
				keyboardType='email-address'
				autoCapitalize='none'
			/>

			<Text style={styles.label}>Phone *</Text>
			<Input
				style={styles.input}
				value={values.contactPhone}
				onChangeText={(v) => setField('contactPhone', v)}
				keyboardType='phone-pad'
			/>

			<TouchableOpacity
				style={styles.toggleAddrBtn}
				onPress={() => setField('showContactAddr', !values.showContactAddr)}
				activeOpacity={0.8}
			>
				<Ionicons
					name={
						values.showContactAddr
							? 'chevron-up-circle-outline'
							: 'add-circle-outline'
					}
					size={16}
					color={theme.colors.accent}
				/>
				<Text style={styles.toggleAddrText}>
					{values.showContactAddr
						? 'Hide contact address'
						: 'Add contact address (optional)'}
				</Text>
			</TouchableOpacity>
		</>
	);
}
