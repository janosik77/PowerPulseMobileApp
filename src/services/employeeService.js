import { API_BASE_URL, getAuthHeaders } from './api/client';

export async function fetchEmployeesAPI() {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/employees`, { headers });
	if (!res.ok) throw new Error(`Failed to fetch employees (${res.status})`);
	return await res.json();
}

export async function fetchEmployeeByIdAPI(id) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/employees/${encodeURIComponent(id)}`,
		{ headers },
	);
	if (!res.ok) throw new Error(`Failed to fetch employee (${res.status})`);
	return await res.json();
}

export async function fetchEmployeePublicDataAPI(id) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/employees/${encodeURIComponent(id)}/public`,
		{ headers },
	);
	if (!res.ok)
		throw new Error(`Failed to fetch employee public data (${res.status})`);
	return await res.json();
}

/**
 * Tries to load full employee data (admin / own profile).
 * Falls back to public endpoint if the server returns 4xx (e.g. 403 Forbidden).
 * Returns { data, isPublicOnly }
 */
export async function fetchEmployeeDetailAPI(id) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/employees/${encodeURIComponent(id)}`,
		{ headers },
	);
	if (res.ok) {
		const data = await res.json();
		return { data, isPublicOnly: false };
	}
	// Fallback to public endpoint
	const pubRes = await fetch(
		`${API_BASE_URL}/employees/${encodeURIComponent(id)}/public`,
		{ headers },
	);
	if (!pubRes.ok)
		throw new Error(`Failed to fetch employee (${pubRes.status})`);
	const data = await pubRes.json();
	return { data, isPublicOnly: true };
}

export async function createEmployeeAPI(data) {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/employees`, {
		method: 'POST',
		headers,
		body: JSON.stringify(data),
	});
	if (!res.ok) {
		const text = await res.text().catch(() => null);
		let msg = `Failed to create employee (${res.status})`;
		try {
			const j = JSON.parse(text);
			// ASP.NET validation errors: { errors: { FieldName: ["msg"] } }
			if (j?.errors && typeof j.errors === 'object') {
				msg = Object.entries(j.errors)
					.map(
						([field, msgs]) =>
							`${field}: ${Array.isArray(msgs) ? msgs.join(', ') : msgs}`,
					)
					.join('\n');
			} else {
				msg = j?.message || j?.title || text || msg;
			}
		} catch {
			if (text) msg = text;
		}
		console.log('[createEmployee] 400 body:', text);
		throw new Error(msg);
	}
	return await res.json();
}

export async function updateEmployeeAPI(id, data) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/employees/${encodeURIComponent(id)}`,
		{
			method: 'PUT',
			headers,
			body: JSON.stringify(data),
		},
	);
	if (!res.ok) {
		const text = await res.text().catch(() => null);
		let msg = `Failed to update employee (${res.status})`;
		try {
			const j = JSON.parse(text);
			msg = j?.message || j?.title || JSON.stringify(j?.errors) || text || msg;
		} catch {
			if (text) msg = text;
		}
		throw new Error(msg);
	}
	return await res.json();
}

export async function deleteEmployeeAPI(id) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/employees/${encodeURIComponent(id)}`,
		{
			method: 'DELETE',
			headers,
		},
	);
	if (!res.ok) throw new Error(`Failed to delete employee (${res.status})`);
}

export async function fetchEmployeeSelectOptionsAPI() {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/employees/select-options`, {
		headers,
	});
	if (!res.ok)
		throw new Error(`Failed to fetch employee select options (${res.status})`);
	const data = await res.json();
	return (data || []).map((e) => ({
		id: e.value ?? e.Value ?? e.id,
		name: e.label ?? e.Label ?? e.fullName ?? `Employee #${e.value ?? e.id}`,
	}));
}
