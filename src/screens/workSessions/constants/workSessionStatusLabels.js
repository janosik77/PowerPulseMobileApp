import theme from '../../../theme';

export const STATUS_LABELS = {
	0: { label: 'Active', color: theme.colors.success },
	1: { label: 'Completed', color: theme.colors.info },
};

export const INVOICE_STATUS_LABELS = {
	0: { label: 'Not invoiced', color: theme.colors.muted },
	1: { label: 'Invoiced', color: theme.colors.success },
};
