import { API_BASE_URL } from '../../../services/api';

const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '');

export function resolveMediaUrl(value) {
	if (!value || typeof value !== 'string') return null;
	const t = value.trim();
	if (!t) return null;
	if (/^(https?:\/\/|data:)/i.test(t)) return t;
	if (t.startsWith('/')) return `${API_ORIGIN}${t}`;
	return `${API_ORIGIN}/${t}`;
}

export function formatDate(dateStr) {
	if (!dateStr) return '—';
	return new Date(dateStr).toLocaleDateString('en-GB', {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
	});
}

export function formatAddress(address) {
	if (!address) return null;
	const parts = [];
	const line1 = [address.street, address.buildingNumber]
		.filter(Boolean)
		.join(' ');
	const lineApt = address.apartmentNumber
		? `${line1}/${address.apartmentNumber}`
		: line1;
	if (lineApt) parts.push(lineApt);
	const line2 = [address.postalCode, address.city].filter(Boolean).join(' ');
	if (line2) parts.push(line2);
	if (address.country) parts.push(address.country);
	return parts;
}
