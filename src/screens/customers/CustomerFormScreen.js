import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useCustomerForm } from './hooks/useCustomerForm';
import CustomerCompanySection from './components/form/CustomerCompanySection';
import CustomerCompanyAddressSection from './components/form/CustomerCompanyAddressSection';
import CustomerContactSection from './components/form/CustomerContactSection';
import CustomerContactAddressSection from './components/form/CustomerContactAddressSection';
import CustomerFormActions from './components/form/CustomerFormActions';
import styles from './styles/customerFormStyles';

export default function CustomerFormScreen() {
	const route = useRoute();
	const navigation = useNavigation();
	const {
		isEdit,
		values,
		setField,
		companyPreview,
		contactPreview,
		submitting,
		showStatusPicker,
		setShowStatusPicker,
		pickCompanyImage,
		pickContactImage,
		removeCompanyImage,
		removeContactImage,
		handleSubmit,
	} = useCustomerForm({ route, navigation });

	return (
		<SafeAreaView style={styles.safe}>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.container}
				keyboardShouldPersistTaps='handled'
			>
				<CustomerCompanySection
					values={values}
					setField={setField}
					companyPreview={companyPreview}
					pickCompanyImage={pickCompanyImage}
					removeCompanyImage={removeCompanyImage}
					showStatusPicker={showStatusPicker}
					setShowStatusPicker={setShowStatusPicker}
				/>

				<CustomerCompanyAddressSection values={values} setField={setField} />

				<CustomerContactSection
					values={values}
					setField={setField}
					contactPreview={contactPreview}
					pickContactImage={pickContactImage}
					removeContactImage={removeContactImage}
				/>

				<CustomerContactAddressSection values={values} setField={setField} />

				<CustomerFormActions
					isEdit={isEdit}
					submitting={submitting}
					onCancel={() => navigation.goBack()}
					onSubmit={handleSubmit}
				/>
			</ScrollView>
		</SafeAreaView>
	);
}
