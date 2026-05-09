import { API_BASE_URL, getAuthHeaders } from './api/client';

/**
 * Find the active (open) session for an employee.
 * Returns null if no active session or if employeeId is missing.
 */
export async function getActiveWorkSession(employeeId) {
	if (!employeeId) return null;
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/work-sessions/employee/${encodeURIComponent(employeeId)}`,
		{ headers },
	);
	if (!res.ok) throw new Error(`Failed to fetch sessions (${res.status})`);
	const sessions = await res.json();
	// status 0 = Active, status 1 = Closed
	return (sessions || []).find((s) => s.status === 0 || !s.endedAt) || null;
}

/**
 * Start a new work session for the given project + employee.
 */
export async function startWorkSession({ projectId, employeeId }) {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/work-sessions`, {
		method: 'POST',
		headers,
		body: JSON.stringify({
			projectId,
			employeeId,
			startedAt: new Date().toISOString(),
		}),
	});
	if (!res.ok) {
		const body = await res.json().catch(() => null);
		throw new Error(body?.message || `Failed to start session (${res.status})`);
	}
	return await res.json();
}

/**
 * Close (stop) an active work session.
 */
export async function stopWorkSession(sessionId) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/work-sessions/${encodeURIComponent(sessionId)}/close`,
		{
			method: 'PATCH',
			headers,
			body: JSON.stringify({ endedAt: new Date().toISOString() }),
		},
	);
	if (!res.ok) {
		const body = await res.json().catch(() => null);
		throw new Error(body?.message || `Failed to stop session (${res.status})`);
	}
	// Some PATCH endpoints return 204 No Content
	const text = await res.text();
	return text ? JSON.parse(text) : null;
}

/**
 * Fetch all work sessions (admin).
 */
export async function fetchAllWorkSessionsAPI() {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/work-sessions`, { headers });
	if (!res.ok) throw new Error(`Failed to fetch work sessions (${res.status})`);
	return await res.json();
}

/**
 * Fetch work sessions for a specific employee.
 */
export async function fetchUserWorkSessionsAPI(employeeId) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/work-sessions/employee/${encodeURIComponent(employeeId)}`,
		{ headers },
	);
	if (!res.ok) throw new Error(`Failed to fetch user sessions (${res.status})`);
	return await res.json();
}

/**
 * Fetch a single work session by ID.
 */
export async function fetchWorkSessionByIdAPI(id) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/work-sessions/${encodeURIComponent(id)}`,
		{ headers },
	);
	if (!res.ok) throw new Error(`Failed to fetch session (${res.status})`);
	return await res.json();
}

/**
 * Update a work session (admin).
 * @param {number|string} id
 * @param {{ employeeId?, projectId?, startedAt?, endedAt?, status?, note? }} data
 */
export async function updateWorkSessionAPI(id, data) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/work-sessions/${encodeURIComponent(id)}`,
		{
			method: 'PUT',
			headers: { ...headers, 'Content-Type': 'application/json' },
			body: JSON.stringify(data),
		},
	);
	if (!res.ok) {
		const body = await res.json().catch(() => null);
		throw new Error(
			body?.message || `Failed to update session (${res.status})`,
		);
	}
	const text = await res.text();
	return text ? JSON.parse(text) : null;
}

/**
 * Delete a work session (admin).
 */
export async function deleteWorkSessionAPI(id) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/work-sessions/${encodeURIComponent(id)}`,
		{
			method: 'DELETE',
			headers,
		},
	);
	if (!res.ok) {
		const body = await res.json().catch(() => null);
		throw new Error(
			body?.message || `Failed to delete session (${res.status})`,
		);
	}
}

/**
 * Manually create a work session.
 * @param {{ projectId, employeeId, startedAt, endedAt?, note? }} data
 */
export async function createWorkSessionAPI(data) {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/work-sessions`, {
		method: 'POST',
		headers: { ...headers, 'Content-Type': 'application/json' },
		body: JSON.stringify(data),
	});
	if (!res.ok) {
		const body = await res.json().catch(() => null);
		throw new Error(
			body?.message || `Failed to create session (${res.status})`,
		);
	}
	return await res.json();
}
