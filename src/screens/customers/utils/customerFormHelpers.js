import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { resolveMediaUrl } from '../../../services/api';

export function buildInitialCustomerFormValues(initialCustomer) {
	const addr = initialCustomer?.address ?? {};
	const cAddr = initialCustomer?.contactPerson?.address ?? {};

	return {
		companyName: initialCustomer?.companyName || '',
		taxId: initialCustomer?.taxId || '',
		phoneNumber: initialCustomer?.phoneNumber || '',
		status: initialCustomer?.status ?? 2,
		contactFirstName: initialCustomer?.contactPerson?.firstName || '',
		contactLastName: initialCustomer?.contactPerson?.lastName || '',
		contactEmail: initialCustomer?.contactPerson?.email || '',
		contactPhone: initialCustomer?.contactPerson?.phone || '',
		addrCountry: addr.country ?? '',
		addrPostalCode: addr.postalCode ?? '',
		addrCity: addr.city ?? '',
		addrStreet: addr.street ?? '',
		addrBuilding: addr.buildingNumber ?? '',
		addrApartment: addr.apartmentNumber ?? '',
		showContactAddr: !!(cAddr.city || cAddr.street),
		cAddrCountry: cAddr.country ?? '',
		cAddrPostalCode: cAddr.postalCode ?? '',
		cAddrCity: cAddr.city ?? '',
		cAddrStreet: cAddr.street ?? '',
		cAddrBuilding: cAddr.buildingNumber ?? '',
		cAddrApartment: cAddr.apartmentNumber ?? '',
	};
}

export function buildInitialPreviews(initialCustomer) {
	return {
		companyPreview: initialCustomer?.avatarUrl
			? resolveMediaUrl(initialCustomer.avatarUrl)
			: '',
		contactPreview: initialCustomer?.contactPerson?.avatarUrl
			? resolveMediaUrl(initialCustomer.contactPerson.avatarUrl)
			: '',
	};
}

export function preparePickedImage(asset) {
	const uri = asset.uri || asset;
	const fileName =
		asset.fileName ||
		asset.fileName ||
		(uri ? uri.split('/').pop() : `img-${Date.now()}.jpg`);
	let type = asset.type;
	if (!type) {
		const ext = (fileName || '').split('.').pop();
		type = ext ? `image/${ext}` : 'image/jpeg';
	} else if (!type.includes('/')) {
		type = `image/${type}`;
	}

	return { uri, name: fileName, type };
}

export async function pickImage(setImage, setPreview) {
	const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
	if (status !== 'granted') {
		Alert.alert(
			'Permission required',
			'Permission to access photos is required.',
		);
		return;
	}

	const result = await ImagePicker.launchImageLibraryAsync({
		mediaTypes: ['images'],
		allowsEditing: true,
		quality: 0.7,
	});

	if (result.canceled) return;
	const asset = result.assets ? result.assets[0] : result;
	const file = preparePickedImage(asset);
	setImage(file);
	setPreview(file.uri);
}
