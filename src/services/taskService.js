import { API_BASE_URL, getAuthHeaders } from './api/client';

export async function fetchMyTasksAPI() {
	const response = await fetch(`${API_BASE_URL}/projects/tasks/employee`, {
		headers: await getAuthHeaders(),
	});
	if (!response.ok) {
		const msg = await response.text().catch(() => response.statusText);
		throw new Error(msg || `HTTP ${response.status}`);
	}
	return response.json();
}

export async function patchMyTaskStatusAPI(taskId, status) {
	const response = await fetch(
		`${API_BASE_URL}/projects/tasks/${encodeURIComponent(taskId)}`,
		{
			method: 'PUT',
			headers: await getAuthHeaders(),
			body: JSON.stringify({ status }),
		},
	);
	if (!response.ok) {
		const msg = await response.text().catch(() => response.statusText);
		throw new Error(msg || `HTTP ${response.status}`);
	}
}

export async function fetchTaskByIdAPI(taskId) {
	const response = await fetch(`${API_BASE_URL}/projects/tasks/${taskId}`, {
		headers: await getAuthHeaders(),
	});
	if (!response.ok) {
		const msg = await response.text().catch(() => response.statusText);
		throw new Error(msg || `HTTP ${response.status}`);
	}
	return response.json();
}

export async function fetchProjectTasksAPI(projectId) {
	return [];
}

export async function createProjectTaskAPI(
	projectId,
	data,
	createdByEmployeeId,
) {
	const headers = await getAuthHeaders();
	const url = createdByEmployeeId
		? `${API_BASE_URL}/projects/${encodeURIComponent(projectId)}/tasks?createdByEmployeeId=${encodeURIComponent(createdByEmployeeId)}`
		: `${API_BASE_URL}/projects/${encodeURIComponent(projectId)}/tasks`;
	const response = await fetch(url, {
		method: 'POST',
		headers: { ...headers, 'Content-Type': 'application/json' },
		body: JSON.stringify(data),
	});
	if (!response.ok) {
		const msg = await response.text().catch(() => response.statusText);
		throw new Error(msg || `HTTP ${response.status}`);
	}
	return response.json();
}

export async function updateProjectTaskAPI(taskId, data) {
	const headers = await getAuthHeaders();
	const response = await fetch(
		`${API_BASE_URL}/projects/tasks/${encodeURIComponent(taskId)}`,
		{
			method: 'PUT',
			headers: { ...headers, 'Content-Type': 'application/json' },
			body: JSON.stringify(data),
		},
	);
	if (!response.ok) {
		const msg = await response.text().catch(() => response.statusText);
		throw new Error(msg || `HTTP ${response.status}`);
	}
	return response.json();
}

export async function deleteProjectTaskAPI(taskId) {
	const response = await fetch(
		`${API_BASE_URL}/projects/tasks/${encodeURIComponent(taskId)}`,
		{
			method: 'DELETE',
			headers: await getAuthHeaders(),
		},
	);
	if (!response.ok) {
		const msg = await response.text().catch(() => response.statusText);
		throw new Error(msg || `HTTP ${response.status}`);
	}
}
