import { API_BASE_URL, getAuthHeaders } from './api/client';

export async function fetchVehiclesAPI() {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/vehicles`, { headers });
	if (!res.ok) throw new Error(`Failed to fetch vehicles (${res.status})`);
	return await res.json();
}

export async function fetchVehicleByIdAPI(id) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/vehicles/${encodeURIComponent(id)}`,
		{ headers },
	);
	if (!res.ok) throw new Error(`Failed to fetch vehicle (${res.status})`);
	return await res.json();
}

export async function createVehicleIssueAPI(vehicleId, data) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/vehicles/${encodeURIComponent(vehicleId)}/issues`,
		{
			method: 'POST',
			headers,
			body: JSON.stringify(data),
		},
	);
	if (!res.ok) {
		const text = await res.text().catch(() => null);
		let msg = `Failed to create issue (${res.status})`;
		try {
			const j = JSON.parse(text);
			msg = j?.message || j?.title || text || msg;
		} catch {
			if (text) msg = text;
		}
		throw new Error(msg);
	}
	return await res.json();
}

export async function returnVehicleAPI(vehicleId, employeeId) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/vehicles/${encodeURIComponent(vehicleId)}/return`,
		{
			method: 'POST',
			headers,
			body: JSON.stringify({ employeeId }),
		},
	);
	if (!res.ok) throw new Error(`Failed to return vehicle (${res.status})`);
	const text = await res.text();
	return text ? JSON.parse(text) : true;
}

export async function createVehicleAPI(data) {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/vehicles`, {
		method: 'POST',
		headers,
		body: JSON.stringify(data),
	});
	if (!res.ok) throw new Error(`Failed to create vehicle (${res.status})`);
	return await res.json();
}

export async function updateVehicleAPI(id, data) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/vehicles/${encodeURIComponent(id)}`,
		{
			method: 'PUT',
			headers,
			body: JSON.stringify(data),
		},
	);
	if (!res.ok) throw new Error(`Failed to update vehicle (${res.status})`);
	return await res.json();
}

export async function deleteVehicleAPI(id) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/vehicles/${encodeURIComponent(id)}`,
		{
			method: 'DELETE',
			headers,
		},
	);
	if (!res.ok) throw new Error(`Failed to delete vehicle (${res.status})`);
}

export async function assignVehicleAPI(vehicleId, employeeId, note) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/vehicles/${encodeURIComponent(vehicleId)}/assign`,
		{
			method: 'POST',
			headers,
			body: JSON.stringify({ employeeId, note: note ?? null }),
		},
	);
	if (!res.ok) throw new Error(`Failed to assign vehicle (${res.status})`);
	const text = await res.text();
	return text ? JSON.parse(text) : true;
}

export async function updateVehicleIssueAPI(vehicleId, issueId, data) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/vehicles/${encodeURIComponent(vehicleId)}/issues/${encodeURIComponent(issueId)}`,
		{
			method: 'PATCH',
			headers,
			body: JSON.stringify(data),
		},
	);
	if (!res.ok) throw new Error(`Failed to update issue (${res.status})`);
	const text = await res.text();
	return text ? JSON.parse(text) : true;
}

export async function fetchEmployeeAssignedVehicleAPI() {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/vehicles/employee`, { headers });
	if (!res.ok) {
		if (res.status === 404) return null;
		throw new Error(`Failed to fetch assigned vehicle (${res.status})`);
	}
	const text = await res.text();
	return text ? JSON.parse(text) : null;
}
