import { API_BASE_URL, getAuthHeaders } from './api/client';

export async function fetchProjectsAPI() {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/projects`, { headers });
	if (!res.ok) throw new Error(`Failed to fetch projects (${res.status})`);
	return await res.json();
}

/**
 * Lightweight list for pickers — returns [{ value, label }]
 * Mapped internally to [{ id, name }] for consistent picker usage.
 */
export async function fetchProjectSelectOptionsAPI() {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/projects/select-options`, {
		headers,
	});
	if (!res.ok)
		throw new Error(`Failed to fetch project options (${res.status})`);
	const data = await res.json();
	// API returns [{ projectId, projectName, code }]
	// source: PowerPulseWebApp/src/services/projectsApi.js + InvoiceFormDialog.jsx
	return (data || []).map((item, index) => {
		const id = item.projectId ?? item.value ?? item.id ?? `__unknown_${index}`;
		const name =
			item.projectName ?? item.label ?? item.name ?? `Projekt #${id}`;
		const display = item.code ? `${name} (${item.code})` : name;
		return { id, name: display };
	});
}

export async function fetchProjectByIdAPI(id) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/projects/${encodeURIComponent(id)}`,
		{ headers },
	);
	if (!res.ok) throw new Error(`Failed to fetch project (${res.status})`);
	return await res.json();
}

export async function createProjectAPI(data) {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/projects`, {
		method: 'POST',
		headers,
		body: JSON.stringify(data),
	});
	if (!res.ok) throw new Error(`Failed to create project (${res.status})`);
	return await res.json();
}

export async function updateProjectAPI(id, data) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/projects/${encodeURIComponent(id)}`,
		{
			method: 'PUT',
			headers,
			body: JSON.stringify(data),
		},
	);
	if (!res.ok) throw new Error(`Failed to update project (${res.status})`);
	return await res.json();
}

export async function patchProjectTaskStatusAPI(taskId, status) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/projects/tasks/${encodeURIComponent(taskId)}/status`,
		{
			method: 'PATCH',
			headers,
			body: JSON.stringify({ status }),
		},
	);
	if (!res.ok) throw new Error(`Failed to update task status (${res.status})`);
	const text = await res.text();
	return text ? JSON.parse(text) : null;
}

export async function updateProjectNoteAPI(noteId, data) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/projects/notes/${encodeURIComponent(noteId)}`,
		{
			method: 'PUT',
			headers,
			body: JSON.stringify(data),
		},
	);
	if (!res.ok) throw new Error(`Failed to update note (${res.status})`);
	const text = await res.text();
	return text ? JSON.parse(text) : null;
}

export async function createProjectNoteAPI(
	projectId,
	data,
	createdByEmployeeId,
) {
	const headers = await getAuthHeaders();
	const payload = {
		projectId: Number(projectId),
		...data,
		...(createdByEmployeeId != null ? { createdByEmployeeId } : {}),
	};
	const res = await fetch(
		`${API_BASE_URL}/projects/${encodeURIComponent(projectId)}/notes`,
		{
			method: 'POST',
			headers,
			body: JSON.stringify(payload),
		},
	);
	if (!res.ok) {
		const msg = await res.text().catch(() => '');
		throw new Error(msg || `Failed to create note (${res.status})`);
	}
	const text = await res.text();
	return text ? JSON.parse(text) : null;
}

export async function deleteProjectNoteAPI(noteId) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/projects/notes/${encodeURIComponent(noteId)}`,
		{ method: 'DELETE', headers },
	);
	if (!res.ok) throw new Error(`Failed to delete note (${res.status})`);
}

export async function deleteProjectAPI(id) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/projects/${encodeURIComponent(id)}`,
		{ method: 'DELETE', headers },
	);
	if (!res.ok) throw new Error(`Failed to delete project (${res.status})`);
}

export async function fetchCustomerSelectOptionsAPI() {
	const headers = await getAuthHeaders();
	const res = await fetch(`${API_BASE_URL}/customers`, { headers });
	if (!res.ok) throw new Error(`Failed to fetch customers (${res.status})`);
	const data = await res.json();
	return (data || []).map((c) => ({
		id: c.id,
		name: c.companyName ?? `Klient #${c.id}`,
	}));
}

// ===== PROJECT ATTACHMENTS =====

export async function createProjectAttachmentAPI(data) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/projects/${encodeURIComponent(data.projectId)}/attachments`,
		{
			method: 'POST',
			headers,
			body: JSON.stringify(data),
		},
	);
	if (!res.ok) throw new Error(`Failed to create attachment (${res.status})`);
	const text = await res.text();
	return text ? JSON.parse(text) : null;
}

export async function deleteProjectAttachmentAPI(attachmentId) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/projects/attachments/${encodeURIComponent(attachmentId)}`,
		{ method: 'DELETE', headers },
	);
	if (!res.ok) throw new Error(`Failed to delete attachment (${res.status})`);
}
