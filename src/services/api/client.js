import * as SecureStore from 'expo-secure-store';

export let API_BASE_URL = 'http://10.0.2.2:5048/api';

// If you prefer to set the host at runtime, call this helper.
export function setApiBaseUrl(url) {
	API_BASE_URL = url;
}

async function getToken() {
	return await SecureStore.getItemAsync('token');
}

function buildErrorMessage(responseBody, defaultMsg) {
	if (!responseBody) return defaultMsg;
	if (typeof responseBody === 'string') return responseBody;
	if (responseBody.message) return responseBody.message;
	return defaultMsg;
}

export async function loginAPI({ login, password }) {
	try {
		const res = await fetch(`${API_BASE_URL}/auth/login`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ login, password }),
		});

		if (!res.ok) {
			const body = await res.json().catch(() => null);
			throw new Error(buildErrorMessage(body, 'Login failed'));
		}

		return await res.json();
	} catch (err) {
		if (err instanceof TypeError) {
			throw new Error(
				`Network request failed. Check API_BASE_URL (${API_BASE_URL}) and network connectivity.`,
			);
		}
		throw new Error(err.message || 'Login failed');
	}
}

export async function fetchCurrentUserAPI() {
	try {
		const token = await getToken();
		const headers = { 'Content-Type': 'application/json' };
		if (token) headers.Authorization = `Bearer ${token}`;

		const res = await fetch(`${API_BASE_URL}/auth/me`, {
			method: 'GET',
			headers,
		});
		if (!res.ok) {
			const body = await res.json().catch(() => null);
			throw new Error(
				buildErrorMessage(
					body,
					`Failed to fetch current user (status ${res.status})`,
				),
			);
		}
		return await res.json();
	} catch (err) {
		if (err instanceof TypeError) {
			throw new Error(
				`Network request failed. Check API_BASE_URL (${API_BASE_URL}) and network connectivity.`,
			);
		}
		throw new Error(err.message || 'Failed to fetch current user');
	}
}

// Helper to build auth headers (JSON by default). Pass `false` for multipart uploads.
export async function getAuthHeaders(json = true) {
	const token = await getToken();
	const headers = {};
	if (json) headers['Content-Type'] = 'application/json';
	if (token) headers['Authorization'] = `Bearer ${token}`;
	return headers;
}

export function resolveMediaUrl(value) {
	if (!value || typeof value !== 'string') return '';
	const trimmed = value.trim();
	if (!trimmed) return '';
	const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '');
	// Replace localhost / 127.0.0.1 URLs so Android emulator can reach the host machine
	if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(trimmed)) {
		const localOrigin = trimmed.match(
			/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i,
		)[0];
		return trimmed.replace(localOrigin, API_ORIGIN);
	}
	if (/^(https?:\/\/|ftp:\/\/|blob:|data:)/i.test(trimmed)) return trimmed;
	if (trimmed.startsWith('/')) return `${API_ORIGIN}${trimmed}`;
	return `${API_ORIGIN}/${trimmed}`;
}

// Customers endpoints
export async function fetchCustomersAPI() {
	try {
		const res = await fetch(`${API_BASE_URL}/customers`, {
			method: 'GET',
			headers: await getAuthHeaders(),
		});
		if (!res.ok) {
			const body = await res.json().catch(() => null);
			throw new Error(
				buildErrorMessage(
					body,
					`Failed to fetch customers (status ${res.status})`,
				),
			);
		}
		return await res.json();
	} catch (err) {
		if (err instanceof TypeError) {
			throw new Error(
				`Network request failed. Check API_BASE_URL (${API_BASE_URL}) and network connectivity.`,
			);
		}
		throw new Error(err.message || 'Failed to fetch customers');
	}
}

export async function fetchCustomerByIdAPI(id) {
	try {
		const res = await fetch(
			`${API_BASE_URL}/customers/${encodeURIComponent(id)}`,
			{
				method: 'GET',
				headers: await getAuthHeaders(),
			},
		);
		if (!res.ok) {
			const body = await res.json().catch(() => null);
			throw new Error(
				buildErrorMessage(
					body,
					`Failed to fetch customer (status ${res.status})`,
				),
			);
		}
		return await res.json();
	} catch (err) {
		if (err instanceof TypeError) {
			throw new Error(
				`Network request failed. Check API_BASE_URL (${API_BASE_URL}) and network connectivity.`,
			);
		}
		throw new Error(err.message || 'Failed to fetch customer');
	}
}

export async function createCustomerAPI(data) {
	try {
		const res = await fetch(`${API_BASE_URL}/customers`, {
			method: 'POST',
			headers: await getAuthHeaders(true),
			body: JSON.stringify(data),
		});
		if (!res.ok) {
			const body = await res.json().catch(() => null);
			throw new Error(
				buildErrorMessage(
					body,
					`Failed to create customer (status ${res.status})`,
				),
			);
		}
		return await res.json();
	} catch (err) {
		if (err instanceof TypeError) {
			throw new Error(
				`Network request failed. Check API_BASE_URL (${API_BASE_URL}) and network connectivity.`,
			);
		}
		throw new Error(err.message || 'Failed to create customer');
	}
}

export async function updateCustomerAPI(id, data) {
	try {
		const res = await fetch(
			`${API_BASE_URL}/customers/${encodeURIComponent(id)}`,
			{
				method: 'PUT',
				headers: await getAuthHeaders(true),
				body: JSON.stringify(data),
			},
		);
		if (!res.ok) {
			const body = await res.json().catch(() => null);
			throw new Error(
				buildErrorMessage(
					body,
					`Failed to update customer (status ${res.status})`,
				),
			);
		}
		return await res.json();
	} catch (err) {
		if (err instanceof TypeError) {
			throw new Error(
				`Network request failed. Check API_BASE_URL (${API_BASE_URL}) and network connectivity.`,
			);
		}
		throw new Error(err.message || 'Failed to update customer');
	}
}

export async function deleteCustomerAPI(id) {
	try {
		const res = await fetch(
			`${API_BASE_URL}/customers/${encodeURIComponent(id)}`,
			{
				method: 'DELETE',
				headers: await getAuthHeaders(),
			},
		);
		if (!res.ok) {
			const body = await res.json().catch(() => null);
			throw new Error(
				buildErrorMessage(
					body,
					`Failed to delete customer (status ${res.status})`,
				),
			);
		}
		return true;
	} catch (err) {
		if (err instanceof TypeError) {
			throw new Error(
				`Network request failed. Check API_BASE_URL (${API_BASE_URL}) and network connectivity.`,
			);
		}
		throw new Error(err.message || 'Failed to delete customer');
	}
}

// File upload helper (works with expo-image-picker result or { uri, name, type })
export async function uploadFileAPI(file, category, options = {}) {
	if (!file) throw new Error('No file provided.');
	if (!category) throw new Error('Upload category is required.');

	const formData = new FormData();

	// Accept either a File-like object or an object from expo-image-picker
	const fileField = {
		uri: file.uri || file,
		name: file.name || `file-${Date.now()}.jpg`,
		type: file.type || 'image/jpeg',
	};

	formData.append('file', fileField);

	try {
		const res = await fetch(
			`${API_BASE_URL}/uploads/${encodeURIComponent(category)}`,
			{
				method: 'POST',
				headers: await getAuthHeaders(false),
				body: formData,
				signal: options.signal,
			},
		);
		
		if (!res.ok) {
			const text = await res.text().catch(() => null);
			throw new Error(text || `File upload failed (status ${res.status})`);
		}

		const resultText = await res.text().catch(() => null);
		try {
			const parsed = resultText ? JSON.parse(resultText) : {};
			return parsed;
		} catch {
			return resultText || {};
		}
	} catch (err) {
		if (err instanceof TypeError) {
			throw new Error(
				`Network request failed. Check API_BASE_URL (${API_BASE_URL}) and network connectivity.`,
			);
		}
		throw new Error(err.message || 'File upload failed.');
	}
}

export const uploadCustomerAvatarAPI = async (file, options) =>
	uploadFileAPI(file, 'customer', options);

export const uploadVehiclePhotoAPI = async (file, options) =>
	uploadFileAPI(file, 'vehicle', options);

export const uploadEmployeeAvatarAPI = async (file, options) =>
	uploadFileAPI(file, 'employee', options);
