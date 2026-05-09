/**
 * Central enums file for PowerPulse Mobile App.
 * Mirrors PowerPulseWebApp/src/utils/enums.js — DO NOT modify the web app.
 *
 * Each domain section contains:
 *   - STATUS map      (numeric value → key string)
 *   - STATUS_LABELS   (key string → human-readable label)
 *   - STATUS_COLORS   (key string → { color, bg } for badges/pills)
 *
 * Helper functions:
 *   getEnumLabel(value, statusMap, labelsMap)   → string
 *   getEnumColor(value, statusMap, colorsMap)   → { color, bg }
 */

import theme from '../../theme';

const { colors } = theme;

// ─── Helpers ────────────────────────────────────────────────────────────────

export function getEnumLabel(value, statusMap, labelsMap) {
	const key = statusMap?.[value];
	return (key && labelsMap?.[key]) ?? String(value ?? '—');
}

export function getEnumColor(value, statusMap, colorsMap) {
	const key = statusMap?.[value];
	return (
		(key && colorsMap?.[key]) ?? { color: colors.muted, bg: colors.border }
	);
}

// ─── Customers ──────────────────────────────────────────────────────────────

export const CUSTOMER_STATUS = {
	0: 'NOT_ASSIGNET',
	1: 'LEAD',
	2: 'ACTIVE',
	3: 'INACTIVE',
};

export const CUSTOMER_STATUS_LABELS = {
	NOT_ASSIGNET: 'Not Assigned',
	LEAD: 'Lead',
	ACTIVE: 'Active',
	INACTIVE: 'Inactive',
};

export const CUSTOMER_STATUS_COLORS = {
	NOT_ASSIGNET: { color: colors.muted, bg: colors.border },
	LEAD: { color: colors.warning, bg: colors.warningBg },
	ACTIVE: { color: colors.success, bg: colors.successBg },
	INACTIVE: { color: colors.muted, bg: colors.border },
};

// ─── Projects ───────────────────────────────────────────────────────────────

export const PROJECT_STATUS = {
	0: 'DRAFT',
	1: 'ACTIVE',
	2: 'ON_HOLD',
	3: 'COMPLETED',
	4: 'CANCELED',
};

export const PROJECT_STATUS_LABELS = {
	DRAFT: 'Draft',
	ACTIVE: 'Active',
	ON_HOLD: 'On Hold',
	COMPLETED: 'Completed',
	CANCELED: 'Canceled',
};

export const PROJECT_STATUS_COLORS = {
	DRAFT: { color: colors.muted, bg: colors.border },
	ACTIVE: { color: colors.success, bg: colors.successBg },
	ON_HOLD: { color: colors.warning, bg: colors.warningBg },
	COMPLETED: { color: colors.info, bg: colors.infoBg },
	CANCELED: { color: colors.danger, bg: colors.dangerBg },
};

// ─── Employees ──────────────────────────────────────────────────────────────

export const EMPLOYEE_STATUS = {
	0: 'ACTIVE',
	1: 'INACTIVE',
	2: 'TERMINATED',
};

export const EMPLOYEE_STATUS_LABELS = {
	ACTIVE: 'Active',
	INACTIVE: 'Inactive',
	TERMINATED: 'Terminated',
};

export const EMPLOYEE_STATUS_COLORS = {
	ACTIVE: { color: colors.success, bg: colors.successBg },
	INACTIVE: { color: colors.muted, bg: colors.border },
	TERMINATED: { color: colors.danger, bg: colors.dangerBg },
};

// ─── Vehicles ───────────────────────────────────────────────────────────────

export const VEHICLE_STATUS = {
	0: 'AVAILABLE',
	1: 'ASSIGNED',
	2: 'IN_SERVICE',
	3: 'OUT_OF_SERVICE',
	4: 'SOLD',
	5: 'DISPOSED',
};

export const VEHICLE_STATUS_LABELS = {
	AVAILABLE: 'Available',
	ASSIGNED: 'Assigned',
	IN_SERVICE: 'In Service',
	OUT_OF_SERVICE: 'Out of Service',
	SOLD: 'Sold',
	DISPOSED: 'Disposed',
};

export const VEHICLE_STATUS_COLORS = {
	AVAILABLE: { color: colors.success, bg: colors.successBg },
	ASSIGNED: { color: colors.info, bg: colors.infoBg },
	IN_SERVICE: { color: colors.warning, bg: colors.warningBg },
	OUT_OF_SERVICE: { color: colors.danger, bg: colors.dangerBg },
	SOLD: { color: colors.muted, bg: colors.border },
	DISPOSED: { color: colors.muted, bg: colors.border },
};

// ─── Work sessions ──────────────────────────────────────────────────────────

export const WORK_SESSION_STATUS = {
	0: 'ACTIVE',
	1: 'CLOSED',
};

export const WORK_SESSION_STATUS_LABELS = {
	ACTIVE: 'Active',
	CLOSED: 'Closed',
};

export const WORK_SESSION_STATUS_COLORS = {
	ACTIVE: { color: colors.success, bg: colors.successBg },
	CLOSED: { color: colors.muted, bg: colors.border },
};

// ─── Project tasks ──────────────────────────────────────────────────────────

export const PROJECT_TASK_STATUS = {
	0: 'TODO',
	1: 'IN_PROGRESS',
	2: 'DONE',
	3: 'CANCELED',
};

export const PROJECT_TASK_STATUS_LABELS = {
	TODO: 'To do',
	IN_PROGRESS: 'In progress',
	DONE: 'Done',
	CANCELED: 'Canceled',
};

export const PROJECT_TASK_STATUS_COLORS = {
	TODO: { color: colors.muted, bg: colors.border },
	IN_PROGRESS: { color: colors.warning, bg: colors.warningBg },
	DONE: { color: colors.success, bg: colors.successBg },
	CANCELED: { color: colors.danger, bg: colors.dangerBg },
};

export const TASK_PRIORITY = {
	0: 'LOW',
	1: 'MEDIUM',
	2: 'HIGH',
};

export const TASK_PRIORITY_LABELS = {
	LOW: 'Low',
	MEDIUM: 'Medium',
	HIGH: 'High',
};

export const TASK_PRIORITY_COLORS = {
	LOW: { color: colors.info, bg: colors.infoBg },
	MEDIUM: { color: colors.warning, bg: colors.warningBg },
	HIGH: { color: colors.danger, bg: colors.dangerBg },
};

// ─── Project notes ──────────────────────────────────────────────────────────

export const NOTE_TYPE = {
	0: 'GENERAL',
	1: 'INTERNAL',
	2: 'CLIENT',
	3: 'ISSUE',
	4: 'DECISION',
};

export const NOTE_TYPE_LABELS = {
	GENERAL: 'General',
	INTERNAL: 'Internal',
	CLIENT: 'Client',
	ISSUE: 'Issue',
	DECISION: 'Decision',
};

// ─── Invoices ───────────────────────────────────────────────────────────────

export const INVOICE_STATUS = {
	0: 'DRAFT',
	1: 'ISSUED',
	2: 'PAID',
	3: 'CANCELED',
};

export const INVOICE_STATUS_LABELS = {
	DRAFT: 'Draft',
	ISSUED: 'Issued',
	PAID: 'Paid',
	CANCELED: 'Canceled',
};

export const INVOICE_STATUS_COLORS = {
	DRAFT: { color: colors.muted, bg: colors.border },
	ISSUED: { color: colors.info, bg: colors.infoBg },
	PAID: { color: colors.success, bg: colors.successBg },
	CANCELED: { color: colors.danger, bg: colors.dangerBg },
};

// ─── Materials ──────────────────────────────────────────────────────────────

export const MATERIAL_MOVEMENT_TYPE = {
	1: 'PURCHASE_RECEIPT',
	2: 'ISSUE_TO_PROJECT',
	3: 'RETURN_FROM_PROJECT',
	4: 'WAREHOUSE_ADJUSTMENT_INCREASE',
	5: 'WAREHOUSE_ADJUSTMENT_DECREASE',
	6: 'PROJECT_CONSUME',
	7: 'PROJECT_CONSUME_ADJUSTMENT_DECREASE',
};

export const MATERIAL_MOVEMENT_LABELS = {
	PURCHASE_RECEIPT: 'Purchase receipt',
	ISSUE_TO_PROJECT: 'Issue to project',
	RETURN_FROM_PROJECT: 'Return from project',
	WAREHOUSE_ADJUSTMENT_INCREASE: 'Adjustment (+)',
	WAREHOUSE_ADJUSTMENT_DECREASE: 'Adjustment (−)',
	PROJECT_CONSUME: 'Project consumption',
	PROJECT_CONSUME_ADJUSTMENT_DECREASE: 'Consumption return',
};

// ─── Tools ──────────────────────────────────────────────────────────────────

export const TOOL_STATUS = {
	0: 'IN_STOCK',
	1: 'ASSIGNED',
	2: 'IN_SERVICE',
	3: 'RETIRED',
};

export const TOOL_STATUS_LABELS = {
	IN_STOCK: 'In stock',
	ASSIGNED: 'Assigned',
	IN_SERVICE: 'In service',
	RETIRED: 'Retired',
};

export const TOOL_CONDITION = {
	0: 'NEW',
	1: 'GOOD',
	2: 'OK',
	3: 'DAMAGED',
	4: 'LOST',
};

export const TOOL_CONDITION_LABELS = {
	NEW: 'New',
	GOOD: 'Good',
	OK: 'OK',
	DAMAGED: 'Damaged',
	LOST: 'Lost',
};

// === PROJECT ATTACHMENTS ===
export const ATTACHMENT_TYPE = {
	0: 'OTHER',
	1: 'DOCUMENT',
	2: 'IMAGE',
	3: 'CONTRACT',
};

export const ATTACHMENT_TYPE_LABELS = {
	OTHER: 'Other',
	DOCUMENT: 'Document',
	IMAGE: 'Image',
	CONTRACT: 'Contract',
};

// ─── Vehicle issue status (GenericStatus) ────────────────────────────────────

export const ISSUE_STATUS = {
	0: 'OPEN',
	1: 'IN_PROGRESS',
	2: 'RESOLVED',
	3: 'CLOSED',
};

export const ISSUE_STATUS_LABELS = {
	OPEN: 'Open',
	IN_PROGRESS: 'In Progress',
	RESOLVED: 'Resolved',
	CLOSED: 'Closed',
};

export const ISSUE_STATUS_COLORS = {
	OPEN: { color: colors.warning, bg: colors.warningBg },
	IN_PROGRESS: { color: colors.info, bg: colors.infoBg },
	RESOLVED: { color: colors.success, bg: colors.successBg },
	CLOSED: { color: colors.muted, bg: colors.border },
};
