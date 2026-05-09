import { API_BASE_URL, getAuthHeaders } from './api/client';

export const MOVEMENT_TYPE_CONSUME = 6; // PROJECT_CONSUME
export const MOVEMENT_TYPE_RESTORE = 7; // PROJECT_CONSUME_ADJUSTMENT_DECREASE (cofnij consume → available)
export const MOVEMENT_TYPE_RETURN_STORAGE = 3; // RETURN_FROM_PROJECT (available → warehouse)

/**
 * Fetch all materials allocated to a project with their current balance.
 * GET /api/materials/projects/{projectId}/balance
 */
export async function fetchProjectBalanceAPI(projectId) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/materials/projects/${encodeURIComponent(projectId)}/balance`,
		{ headers },
	);
	if (!res.ok) throw new Error(`Failed to fetch materials (${res.status})`);
	return await res.json();
}

/**
 * Fetch the consumption history for a project.
 * GET /api/materials/projects/{projectId}/consumption
 */
export async function fetchProjectConsumptionAPI(projectId) {
	const headers = await getAuthHeaders();
	const res = await fetch(
		`${API_BASE_URL}/materials/projects/${encodeURIComponent(projectId)}/consumption`,
		{ headers },
	);
	if (!res.ok) throw new Error(`Failed to fetch consumption (${res.status})`);
	return await res.json();
}

/**
 * Create a material movement (consume or restore).
 * POST /api/materials/movements?createdByUserId={userId}
 *
 * movement shape:
 *   { materialId, movementType, projectId, quantity, unit, note }
 */
export async function createMaterialMovementAPI(movement, createdByUserId) {
	const headers = await getAuthHeaders();
	const url = createdByUserId
		? `${API_BASE_URL}/materials/movements?createdByUserId=${encodeURIComponent(createdByUserId)}`
		: `${API_BASE_URL}/materials/movements`;

	const res = await fetch(url, {
		method: 'POST',
		headers,
		body: JSON.stringify(movement),
	});

	if (!res.ok) {
		const body = await res.json().catch(() => null);
		throw new Error(
			body?.message || `Błąd zapisu ruchu materiału (${res.status})`,
		);
	}
	const text = await res.text();
	return text ? JSON.parse(text) : null;
}
